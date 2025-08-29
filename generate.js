import { v2 as cloudinary } from 'cloudinary';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    try {
        const { publicIds } = req.body;
        
        if (publicIds.length < 2) {
            return res.status(400).json({ message: 'At least two video public IDs are required.' });
        }

        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET
        });

        const combinedVideoUrl = cloudinary.url(publicIds[0], {
            resource_type: "video",
            transformation: [
                { effect: "concatenate", video: `video:${publicIds[1].replace(/\//g, ':')}` },
                { effect: "concatenate", video: `video:${publicIds[2].replace(/\//g, ':')}` },
                { effect: "concatenate", video: `video:${publicIds[3].replace(/\//g, ':')}` },
                { effect: "concatenate", video: `video:${publicIds[4].replace(/\//g, ':')}` },
            ]
        });

        res.status(200).json({ videoUrl: combinedVideoUrl });

    } catch (error) {
        console.error("Error during video generation:", error);
        res.status(500).json({ message: 'An error occurred during video generation.', error: error.message });
    }
}
