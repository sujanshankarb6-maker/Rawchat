import { StreamChat } from "stream-chat";
import { clerkClient } from "@clerk/nextjs/server";

const api_key = "qaqdshysje2a";
const api_secret =
  "hf8d2a8map42e7h3tch8x9jbjzdgppahsp73mn6sv5svt72kd6fzrvpr5fcpy7j7";
// const user_id = "user_36nFYBh8u4r0s7RqSYaxEOZFW0N";

export async function POST(request) {
  const serverClient = StreamChat.getInstance(api_key, api_secret);

  const user = await request.json();

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  const token = serverClient.createToken(user.data.id);
  //   console.log("Generated token:", token);
  console.log("A new user has been created", token);
  const client = await clerkClient();
  await serverClient.upsertUser({ id: user.data.id });

  await client.users.updateUserMetadata(user.data.id, {
    publicMetadata: {
      token: token,
    },
  });

  //   Give access to this user for all chats

  const slugs = [
    "Python-discussion-new",
    "Js-discussion-new",
    "React-discussion-new",
    "Nextjs-discussion-new",
    "Nodejs-discussion-new",
    "Expressjs-disccussion-new",
    "MongoDB-discussion-new",
    "Database-discussion-new",
    "Machine-learning-discussion-new",
    "Devops-discussion-new",

    "Cloud-discussion-new",
    "C-discussion-new",
    "Cpp-discussion-new",
    "Java-discussion-new",
    "Dsa-discussion-new",
    "Cyber-security-discussion-new",

    "Career-discussion-new",
    "general-discussion-new",
    ,
  ];
  slugs.forEach(async (item) => {
    const channel = serverClient.channel("messaging", item, {
      image: "https://getstream.io/random_png/?name=react",
      name: capitalize(item),
      created_by_id: user.data.id,
    });
    await channel.create();
    channel.addMembers([user.data.id]);
  });

  return Response.json({ message: "Hello World" });
}
