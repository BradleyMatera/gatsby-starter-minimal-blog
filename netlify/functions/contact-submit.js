const { sendContactNotification } = require("./_email");

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "method_not_allowed" }),
    };
  }

  let data;
  try {
    const contentType = event.headers["content-type"] || "";
    if (contentType.includes("application/json")) {
      data = JSON.parse(event.body || "{}");
    } else {
      const params = new URLSearchParams(event.body || "");
      data = {
        name: params.get("name") || "",
        topic: params.get("topic") || "website",
        business: params.get("business") || "",
        contact: params.get("contact") || "",
        website: params.get("website") || "",
        goal: params.get("goal") || "",
        range: params.get("range") || "",
        launch: params.get("launch") || "",
        source: params.get("source") || "",
        sourceCity: params.get("sourceCity") || "",
        landingPage: params.get("landingPage") || "",
        packageInterest: params.get("packageInterest") || "",
        "bot-field": params.get("bot-field") || "",
      };
    }
  } catch (error) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "invalid_input" }),
    };
  }

  if (data["bot-field"]) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true }),
    };
  }

  const topics = new Map([
    ["website", "Website plan request"],
    ["support", "Order and customer support"],
    ["professional", "Professional inquiry"],
    ["general", "General inquiry"],
  ]);
  const topic = data.topic || "website";
  const required = ["name", "contact", topic === "website" ? "business" : "goal"];
  if (!topics.has(topic) || required.some(key => typeof data[key] !== "string" || !data[key].trim())) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "missing_required_fields" }),
    };
  }

  try {
    const subject = topics.get(topic);
    const sent = await sendContactNotification({ ...data, subject });

    // Also send to ops platform intake API (creates lead, task, contact, etc.)
    try {
      if (topic === "website") await fetch("https://ops.bradleymatera.dev/api/intake/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: data.name?.split(" ")[0] || data.name,
          last_name: data.name?.split(" ").slice(1).join(" ") || null,
          email: data.contact?.includes("@") ? data.contact : null,
          phone: data.contact?.includes("@") ? null : data.contact,
          company: data.business,
          subject: `Website inquiry: ${data.business}`,
          message: [
            data.goal && `Goal: ${data.goal}`,
            data.range && `Budget: ${data.range}`,
            data.launch && `Launch: ${data.launch}`,
            data.website && `Website: ${data.website}`,
            data.source && `Source: ${data.source}`,
            data.sourceCity && `Source city: ${data.sourceCity}`,
            data.landingPage && `Landing page: ${data.landingPage}`,
            data.packageInterest && `Package interest: ${data.packageInterest}`,
          ].filter(Boolean).join("\n") || `New inquiry from ${data.name} at ${data.business}`,
        }),
      });
    } catch (opsErr) {
      console.error("ops intake failed (non-fatal):", opsErr);
    }

    if (!sent) {
      return {
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          error: "email_not_configured",
          message: "RESEND_API_KEY or ORDER_EMAIL_FROM not set in Netlify env vars.",
        }),
      };
    }
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true }),
    };
  } catch (error) {
    console.error("contact-submit error", error);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "server_error" }),
    };
  }
};
