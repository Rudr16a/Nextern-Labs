// Activated FormSubmit form: https://formsubmit.co/el/yocona
// AJAX submissions must use the verified email, not the /el/ slug.
export const FORM_SUBMIT_ENDPOINT = "https://formsubmit.co/el/yocona";
export const FORM_RECIPIENT_EMAIL = "nexternlabs@gmail.com";
const FORM_SUBMIT_AJAX_URL =
  "https://formsubmit.co/ajax/nexternlabs@gmail.com";

export type FormSubmitResult =
  | { success: true }
  | { success: false; message: string };

export async function submitForm(params: {
  subject: string;
  name: string;
  email: string;
  fields: Record<string, string>;
}): Promise<FormSubmitResult> {
  try {
    const response = await fetch(FORM_SUBMIT_AJAX_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: params.subject,
        _replyto: params.email,
        _captcha: "false",
        _template: "table",
        name: params.name,
        email: params.email,
        ...params.fields,
      }),
    });

    const data = (await response.json()) as {
      success?: string | boolean;
      message?: string;
    };

    if (response.ok && String(data.success).toLowerCase() === "true") {
      return { success: true };
    }

    return {
      success: false,
      message:
        data.message ||
        `Failed to send your message. Please email us at ${FORM_RECIPIENT_EMAIL}.`,
    };
  } catch {
    return {
      success: false,
      message: `Network error. Please try again or email us at ${FORM_RECIPIENT_EMAIL}.`,
    };
  }
}
