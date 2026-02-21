import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import FormData from 'form-data';
import https from 'https';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PINATA_API_KEY = process.env.PINATA_API_KEY || '62624d104ebd6c3ff915';
const PINATA_SECRET = process.env.PINATA_SECRET || ''; // Will try without first

function uploadToPinata(data, filename, isJSON = false) {
    return new Promise((resolve, reject) => {
        const formData = new FormData();

        if (isJSON) {
            formData.append('file', Buffer.from(JSON.stringify(data)), {
                filename: filename,
                contentType: 'application/json'
            });
        } else {
            formData.append('file', data, {
                filename: filename,
                contentType: 'image/png'
            });
        }

        const headers = formData.getHeaders();

        // Add Pinata API key
        if (PINATA_API_KEY) {
            headers['pinata_api_key'] = PINATA_API_KEY;
            if (PINATA_SECRET) {
                headers['pinata_secret_api_key'] = PINATA_SECRET;
            }
        }

        const options = {
            hostname: 'api.pinata.cloud',
            path: '/pinning/pinFileToIPFS',
            method: 'POST',
            headers: headers
        };

        const req = https.request(options, (res) => {
            let responseData = '';
            res.on('data', (chunk) => responseData += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    resolve(JSON.parse(responseData));
                } else {
                    reject(new Error(`Upload failed (${res.statusCode}): ${responseData}`));
                }
            });
        });

        req.on('error', reject);
        formData.pipe(req);
    });
}

async function uploadNFT() {
    console.log('🚀 Uploading Cyber Dog NFT to IPFS via Pinata...\n');

    try {
        // Read image
        const imagePath = join(__dirname, 'public/nft-assets/cyber-dog.png');
        console.log('📁 Reading image from:', imagePath);
        const imageData = readFileSync(imagePath);

        console.log('📤 Step 1/2: Uploading image to IPFS...');
        const imageResult = await uploadToPinata(imageData, 'cyber-dog.png', false);
        const imageCID = imageResult.IpfsHash;
        console.log('✅ Image uploaded! CID:', imageCID);

        // Create metadata
        const metadata = {
            name: 'Cyber Dog NFT',
            description: 'A legendary cyber dog from SpeedRunEthereum Challenge 0. This vaporwave-styled NFT represents the fusion of blockchain technology and digital art.',
            image: `ipfs://${imageCID}`,
            attributes: [
                { trait_type: 'Type', value: 'Cyber Dog' },
                { trait_type: 'Theme', value: 'Neon Vaporwave' },
                { trait_type: 'Rarity', value: 'Legendary' },
                { trait_type: 'Network', value: 'Sepolia' },
                { trait_type: 'Challenge', value: 'SpeedRunEthereum #0' },
                { trait_type: 'Style', value: 'Voxel Art' }
            ]
        };

        console.log('\n📤 Step 2/2: Uploading metadata to IPFS...');
        const metadataResult = await uploadToPinata(metadata, 'metadata.json', true);
        const metadataCID = metadataResult.IpfsHash;
        console.log('✅ Metadata uploaded! CID:', metadataCID);

        console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('✅ UPLOAD SUCCESSFUL!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
        console.log('📦 Metadata CID:', metadataCID);
        console.log('🖼️  Image CID:', imageCID);
        console.log('\n🌐 View metadata:', `https://ipfs.io/ipfs/${metadataCID}`);
        console.log('🌐 View image:', `https://ipfs.io/ipfs/${imageCID}\n`);

        // Update MintButton.tsx
        console.log('📝 Updating MintButton.tsx...');
        const mintButtonPath = join(__dirname, 'components/MintButton.tsx');
        let content = readFileSync(mintButtonPath, 'utf8');
        const oldCID = 'QmZ4tDuves1w52TmAwTB8uV3tn4ktzk2qc1K14jaa1r8vL';
        content = content.replace(oldCID, metadataCID);
        writeFileSync(mintButtonPath, content);

        console.log('✅ Updated MintButton.tsx with new CID!\n');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🎉 ALL DONE!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('\n✨ Your NFT is on IPFS and your code is updated!');
        console.log('🌐 Check http://localhost:3000 to see your site!');
        console.log('🎯 Try minting - it will use YOUR cyber dog!\n');

    } catch (error) {
        console.error('\n❌ Error:', error.message);

        if (error.message.includes('KEYS_MUST_BE_STRINGS') || error.message.includes('Unauthorized')) {
            console.log('\n⚠️  Pinata requires BOTH API Key AND Secret Key.');
            console.log('\n📝 To get your secret key:');
            console.log('1. Go to https://app.pinata.cloud');
            console.log('2. Click "API Keys" in sidebar');
            console.log('3. Find your key or create new one');
            console.log('4. Copy BOTH the API Key AND API Secret');
            console.log('\nThen run:');
            console.log('export PINATA_API_KEY="your_api_key"');
            console.log('export PINATA_SECRET="your_api_secret"');
            console.log('node upload-pinata.mjs\n');
        }

        process.exit(1);
    }
}

uploadNFT();
