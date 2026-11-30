import TopNav from "../../components/TopNav";
import PageHeader from "../../components/PageHeader";
import ContactForm from "../../components/ContactForm";

export default function ContactPage() {
  async function sendMessage(_previousState, formData) {
    "use server";

    const nameValue = formData.get("name");
    const emailValue = formData.get("email");
    const contentValue = formData.get("content");

    if (
      typeof nameValue !== "string" ||
      typeof emailValue !== "string" ||
      typeof contentValue !== "string"
    ) {
      return {
        success: false,
        message: "Please fill in your name, email and message.",
      };
    }

    const name = nameValue.trim();
    const email = emailValue.trim();
    const content = contentValue.trim();

    if (!name || !email || !content) {
      return {
        success: false,
        message: "Please fill in all three fields.",
      };
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return {
        success: false,
        message: "Please enter a valid email address.",
      };
    }

    const apiUrl = process.env.API_URL || "http://localhost:4000";

    try {
      const response = await fetch(`${apiUrl}/contact_messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          content,
          date: new Date().toISOString(),
        }),
      });

      if (response.status === 400) {
        return {
          success: false,
          message: "Please check your name, email and message.",
        };
      }

      if (!response.ok) {
        return {
          success: false,
          message: "Could not send your message. Please try again later.",
        };
      }

      return {
        success: true,
        message: "Your message has been sent. Thank you!",
      };
    } catch {
      return {
        success: false,
        message: "Could not connect to the service. Please try again later.",
      };
    }
  }

  return (
    <>
      <TopNav />

      <main className="flex-1 bg-zinc-950 text-white">
        <PageHeader title="Contact Us" />

        <div className="px-6 py-20">
          <ContactForm sendMessage={sendMessage} />
        </div>
      </main>
    </>
  );
}
