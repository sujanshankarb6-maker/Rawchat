"use client";

import { useState, useEffect } from "react";
import {
  useCreateChatClient,
  Chat,
  Channel,
  ChannelHeader,
  MessageList,
  MessageInput,
  Thread,
  Window,
} from "stream-chat-react";

import "stream-chat-react/dist/css/v2/index.css";

function capitalize(str = "") {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const ChatForum = ({ clerkUser, slug }) => {
  const apiKey = "qaqdshysje2a";

  const user = {
    id: clerkUser.id,
    name: clerkUser.name,
    image: `https://getstream.io/random_png/?name=${clerkUser.name}`,
  };

  const [channel, setChannel] = useState(null);

  const client = useCreateChatClient({
    apiKey,
    tokenOrProvider: clerkUser.token,
    userData: user,
  });

  useEffect(() => {
    if (!client || !slug) return;

    const forumChannel = client.channel("messaging", slug, {
      name: capitalize(slug),
      members: [user.id], // ✅ REQUIRED
    });

    const setupChannel = async () => {
      await forumChannel.watch(); // ✅ important
      setChannel(forumChannel);
    };

    setupChannel();
  }, [client, slug, user.id]);

  if (!client || !channel) {
    return <div>Setting up client & connection...</div>;
  }

  return (
    <Chat client={client}>
      <Channel channel={channel}>
        <Window>
          <ChannelHeader />
          <MessageList />
          <MessageInput />
        </Window>
        <Thread />
      </Channel>
    </Chat>
  );
};

export default ChatForum;
