import { NFTStorage, File } from 'nft.storage';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// NFT.Storage API key - FREE to get from https://nft.storage
const NFT_STORAGE_KEY = process.env.NFT_STORAGE_KEY || 'YOUR_API_KEY_HERE';

async function uploadToIPFS() {
    console.log('🚀 Starting IPFS upload...\n');

    // Initialize NFT.Storage client
    const client = new NFTStorage({ token: NFT_STORAGE_KEY });

    try {
        // Read the cyber dog image
        const imagePath = join(__dirname, '../public/nft-assets/cyber-dog.png');
        console.log('📁 Reading image from:', imagePath);
        const imageData = readFileSync(imagePath);

        // Create metadata
        const metadata = {
            name: 'Cyber Dog NFT',
            description: 'A legendary cyber dog from SpeedRunEthereum Challenge 0. This vaporwave-styled NFT represents the fusion of blockchain technology and digital art.',
            image: new File([imageData], 'cyber-dog.png', { type: 'image/png' }),
            attributes: [
                {
                    trait_type: 'Type',
                    value: 'Cyber Dog'
                },
                {
                    trait_type: 'Theme',
                    value: 'Neon Vaporwave'
                },
                {
                    trait_type: 'Rarity',
                    value: 'Legendary'
                },
                {
                    trait_type: 'Network',
                    value: 'Sepolia'
                },
                {
                    trait_type: 'Challenge',
                    value: 'SpeedRunEthereum #0'
                }
            ]
        };

        console.log('📤 Uploading to IPFS via NFT.Storage...');
        const nft = await client.store(metadata);

        console.log('\n✅ Upload successful!\n');
        console.log('📦 Metadata IPFS URL:', nft.url);
        console.log('🔗 Metadata CID:', nft.ipnft);
        console.log('🖼️  Image IPFS URL:', nft.data.image);

        // Extract just the CID from the metadata URL
        const metadataCID = nft.ipnft.replace('ipfs://', '');

        console.log('\n🎯 Use this CID in your MintButton.tsx:');
        console.log(`   "${metadataCID}"`);

        console.log('\n🌐 View your NFT metadata:');
        console.log(`   https://ipfs.io/ipfs/${metadataCID}`);

        console.log('\n🌐 View your NFT image:');
        const imageCID = nft.data.image.toString().replace('ipfs://', '');
        console.log(`   https://ipfs.io/ipfs/${imageCID}`);

        return {
            metadataCID,
            imageCID,
            metadataURL: nft.url,
            imageURL: nft.data.image.toString()
        };

    } catch (error) {
        console.error('❌ Error uploading to IPFS:', error);

        if (error.message.includes('Unauthorized') || error.message.includes('401')) {
            console.log('\n⚠️  API Key Error!');
            console.log('Please get a FREE API key from https://nft.storage');
            console.log('Then set it as an environment variable:');
            console.log('   export NFT_STORAGE_KEY="your_api_key_here"');
            console.log('Or edit this file and replace YOUR_API_KEY_HERE');
        }

        throw error;
    }
}

// Run the upload
uploadToIPFS()
    .then(() => {
        console.log('\n✨ Done!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('\n💥 Failed:', error.message);
        process.exit(1);
    });
