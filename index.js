import express from "express";
import bodyParser from "body-parser";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(bodyParser.json());

const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;

// Personal menu for Ashad
const ASHAD_MENU = `
Hello! 👋 I am Ashad Muneer.
How can I assist you today? Please select an option:
1. About Ashad
2. Projects by Ashad
3. Freelancing Services
4. Contact Ashad
`;

// Detailed responses for your personal menu
const ASHAD_RESPONSES = {
  1: `👤 *About Ashad*
I am Ashad Muneer, a final-year B.Tech Computer Science & Engineering student at ABES Engineering College, Ghaziabad (Graduating July 2025) with a CGPA of 7.32 (till 6th semester).

I specialize in *Frontend Development* and *UI/UX Design*. I am passionate about creating intuitive and interactive web experiences. 
Key skills include React.js, Node.js, Redux, Tailwind CSS, Firebase, AWS, and MySQL.

Achievements:
- Winner of the internal Smart India Hackathon (out of 124 teams)
- Top 10 contributor in Script Winter of Code (SWoC)
- 8th place in Bennett University Hackathon (out of 140 teams)
- 2nd position in Tech Pravaah'22 at ABES College
`,

  2: `💻 *Projects by Ashad*

Here are some of my notable projects:
1. *Vajra* – An interactive medical emergency platform using React.js, with dynamic routing and intuitive UI for quick emergency services.
2. *ChitChat* – A real-time chat app with Firebase authentication, emoji picker, media sharing, and Zustand state management.
3. *Pop Crat* – A fashion e-commerce platform built with React.js, Node.js, Express, MongoDB, Redux, JWT, and PayPal.
4. *Smart Outfit Recommendation System* – A machine learning-based system recommending outfit combinations using ResNet and Nearest Neighbor models.

View my work: GitHub – https://github.com/ashadmuneer  
Portfolio – https://ashad.info
`,

  3: `🛠 *Freelancing Services by Ashad*

I provide the following services:
- Frontend Web Development (React.js, Next.js, Tailwind, Bootstrap)
- UI/UX Design (Figma, Adobe XD)
- AI Automation & Workflow Optimization
- Custom Chatbot & Bot Creation (WhatsApp, Telegram, Web-based)
- E-commerce Development
- API Integration & Firebase Services
- Landing Page & Portfolio Development

I specialize in building *smart, automated, and interactive digital solutions* to help businesses save time, increase engagement, and grow faster.
Want to collaborate? Type '4' to contact me.
`,

  4: `📞 *Contact Ashad*

You can reach out to me via:
- Email: ashadmuneerofficial@gmail.com
- LinkedIn: https://www.linkedin.com/in/ashad-muneer
- GitHub: https://github.com/ashadmuneer
- Personal Website: https://ashad.info

Available for: FullTime Role In Webdevelopment & SDE , Freelance projects, and Collaboration opportunities.
`
};

// Webhook verification (for initial Meta setup)
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === VERIFY_TOKEN) {
    console.log("Webhook verified!");
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Handle incoming messages
app.post("/webhook", async (req, res) => {
  const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (message) {
    const from = message.from; // Sender's phone number
    const text = message.text?.body?.trim().toLowerCase();

    console.log(`Received: ${text} from ${from}`);

    let reply;

    // Greet user and provide Ashad menu
    if (text === "hi" || text === "hello") {
      reply = ASHAD_MENU;
    }
    // Respond to Ashad-related queries
    else if (["1", "2", "3", "4"].includes(text)) {
      reply = ASHAD_RESPONSES[text];
    }
    else {
      reply = "Please type 'hi' to explore Ashad's portfolio and services.";
    }

    // Send reply
    await axios.post(
      `https://graph.facebook.com/v21.0/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: from,
        text: { body: reply }
      },
      {
        headers: {
          Authorization: `Bearer ${WHATSAPP_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );
  }

  res.sendStatus(200);
});

app.listen(process.env.PORT, () =>
  console.log(`Ashad's Personal Bot running on port ${process.env.PORT}`)
);
