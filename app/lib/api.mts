import { Context } from "@netlify/functions";
import { createClient } from "@supabase/supabase-js";
import "../types/spotifytype";

const key = process.env.SUPABASE_SECRET_KEY;
const url = process.env.SUPABASE_URL;

async function dataFromDatabase() {
  if (!url || !key) {
    console.log("Encironemntal Variables not correctly setup.");
    return {
      Current: null,
      Recent: null,
      TopTracks: null,
      TopArtists: null,
      HotTracks: null,
      HotArtists: null,
    };
  }

  const supabase = createClient(url, key);
  const { data, error } = await supabase.from("spotifydata")
    .select("*");

  if (error) {
    console.log(
      "Error with fetch: " + error.stack + " Cause: " + error.cause +
      " Code: " + error.code,
    );
    return {
      Current: null,
      Recent: null,
      TopTracks: null,
      TopArtists: null,
      HotTracks: null,
      HotArtists: null,
    };
  }

  if (!data || data.length === 0 || data == null) {
    console.log("Data recieved was not correct.");
    return {
      Current: null,
      Recent: null,
      TopTracks: null,
      TopArtists: null,
      HotTracks: null,
      HotArtists: null,
    };
  }

  console.log("SpotifyData: " + data[0].data);
  return data[0].data;
}

export default async (request: Request, context: Context) => {
  const data: SpotifyResponse = await dataFromDatabase();
  if (data.Current === null) {
    console.log("Cannot Find Current");
  }

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });
};
