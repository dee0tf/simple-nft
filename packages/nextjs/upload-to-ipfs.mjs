import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import FormData from 'form-data';
import https from 'https';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function uploadToPinata(data, isJSON = false) {
    return new Promise((resolve, reject) => {
        const formData = new FormData();

        if (isJSON) {
            formData.append('file', Buffer.from(JSON.stringify(data)), {
                filename: 'metadata.json',
                contentType: 'application/json'
            });
        } else {
            formData.append('file', data, {
                filename: 'cyber-dog.png',
                contentType: 'image/png'
            });
        }

        const options = {
            hostname: 'api.pinata.cloud',
            path: '/pinning/pinFileToIPFS',
            method: 'POST',
            headers: formData.getHeaders()
        };

        const req = https.request(options, (res) => {
            let responseData = '';
            res.on('data', (chunk) => responseData += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    resolve(JSON.parse(responseData));
                } else {
                    reject(new Error(`Upload failed: ${responseData}`));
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
        const imageResult = await uploadToPinata(imageData, false);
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
        const metadataResult = await uploadToPinata(metadata, true);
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
        console.log('\n⚠️  Pinata upload failed. Trying alternative method...\n');

        // Fallback: Use web3.storage public gateway
        console.log('📝 Creating metadata file for manual upload...');
        const metadataPath = join(__dirname, 'public/nft-assets/metadata.json');
        const metadata = {
            name: 'Cyber Dog NFT',
            description: 'A legendary cyber dog from SpeedRunEthereum Challenge 0.',
            image: 'ipfs://QmPLEASE_UPLOAD_IMAGE_FIRST',
            attributes: [
                { trait_type: 'Type', value: 'Cyber Dog' },
                { trait_type: 'Theme', value: 'Neon Vaporwave' },
                { trait_type: 'Rarity', value: 'Legendary' }
            ]
        };
        writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));
        console.log('✅ Created metadata template at:', metadataPath);
        console.log('\n📋 Manual upload instructions:');
        console.log('1. Go to https://web3.storage');
        console.log('2. Upload cyber-dog.png → Get CID');
        console.log('3. Update metadata.json with image CID');
        console.log('4. Upload metadata.json → Get CID');
        console.log('5. Update MintButton.tsx line 10 with metadata CID\n');
    }
}

uploadNFT().catch(console.error);
