/* eslint-disable @next/next/no-before-interactive-script-outside-document */
import Navbar from "./navbar";
import Footer from "./footer";
import Script from "next/script";

const UserLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {children}
        <Script id="chatbot-config" strategy="beforeInteractive">
          {`
          window.embeddedChatbotConfig = {
            chatbotId: '6e144a03-841a-47ba-a1b4-c8f184442bd2',
            userId: '88e88e93-4fc0-46cc-92c5-76f674042170',
            domain: 'https://jaano.ai',
            chatApiDomain: 'https://chat.jaano.ai',
            queryExpansion: false,   // ✅ fixed
            reranking: true,
            position: 'bottomRight'
          };
        `}
        </Script>

        <Script
          src="https://jaano.ai/chatbot-embedding.js"
          strategy="afterInteractive"
        />
      </main>
      <Footer />
    </div>
  );
};

export default UserLayout;
