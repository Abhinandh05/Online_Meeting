"use server";

import { currentUser } from "@clerk/nextjs/server";
import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
const apiSecret = process.env.STREAM_SECRET_KEY;

export const tokenProvider = async () => {
    const user = await currentUser();
    if (!user) throw new Error("User not logged in");
    if (!apiKey) throw new Error("Missing Stream API key");
    if (!apiSecret) throw new Error("Missing Stream API secret");

    const client = new StreamClient(apiKey, apiSecret);

    // ✅ Use generateUserToken instead of createToken
    const token = client.generateUserToken({
        user_id: user.id,

        exp: Math.floor(Date.now() / 1000) + 60 * 60,
        iat: Math.floor(Date.now() / 1000) - 60,
    });

    return token;
};
