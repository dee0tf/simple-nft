#!/bin/bash

# Cyber Dog NFT - IPFS Upload Script
# This script will help you upload your NFT to IPFS

echo "🚀 Cyber Dog NFT - IPFS Upload"
echo "================================"
echo ""

# Check if NFT.Storage API key is set
if [ -z "$NFT_STORAGE_KEY" ]; then
    echo "⚠️  NFT.Storage API key not found!"
    echo ""
    echo "📝 Quick Setup (takes 2 minutes):"
    echo "   1. Go to: https://nft.storage"
    echo "   2. Click 'Login' (sign up with email or GitHub - it's FREE)"
    echo "   3. Go to 'API Keys' section"
    echo "   4. Click 'New Key' and copy it"
    echo "   5. Run this command:"
    echo ""
    echo "      export NFT_STORAGE_KEY='your_api_key_here'"
    echo ""
    echo "   6. Then run this script again: ./upload-nft.sh"
    echo ""
    exit 1
fi

echo "✅ API key found!"
echo ""

# Install dependencies if needed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js first."
    exit 1
fi

echo "📦 Installing dependencies..."
cd packages/nextjs
yarn add nft.storage form-data --silent

echo ""
echo "📤 Uploading cyber dog image to IPFS..."

# Create upload script
cat > /tmp/upload-nft.mjs << 'EOF'
import { NFTStorage, File } from 'nft.storage';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const NFT_STORAGE_KEY = process.env.NFT_STORAGE_KEY;

async function uploadNFT() {
  const client = new NFTStorage({ token: NFT_STORAGE_KEY });
  
  // Read image
  const imagePath = join(__dirname, 'public/nft-assets/cyber-dog.png');
  const imageData = readFileSync(imagePath);
  
  console.log('📤 Uploading to IPFS...\n');
  
  // Create metadata
  const metadata = {
    name: 'Cyber Dog NFT',
    description: 'A legendary cyber dog from SpeedRunEthereum Challenge 0. This vaporwave-styled NFT represents the fusion of blockchain technology and digital art.',
    image: new File([imageData], 'cyber-dog.png', { type: 'image/png' }),
    attributes: [
      { trait_type: 'Type', value: 'Cyber Dog' },
      { trait_type: 'Theme', value: 'Neon Vaporwave' },
      { trait_type: 'Rarity', value: 'Legendary' },
      { trait_type: 'Network', value: 'Sepolia' },
      { trait_type: 'Challenge', value: 'SpeedRunEthereum #0' }
    ]
  };
  
  const nft = await client.store(metadata);
  
  const metadataCID = nft.ipnft.replace('ipfs://', '');
  const imageCID = nft.data.image.toString().replace('ipfs://', '');
  
  console.log('✅ Upload successful!\n');
  console.log('📦 Metadata CID:', metadataCID);
  console.log('🖼️  Image CID:', imageCID);
  console.log('\n🌐 View metadata:', `https://ipfs.io/ipfs/${metadataCID}`);
  console.log('🌐 View image:', `https://ipfs.io/ipfs/${imageCID}`);
  
  // Update MintButton.tsx
  const mintButtonPath = join(__dirname, 'components/MintButton.tsx');
  let content = readFileSync(mintButtonPath, 'utf8');
  const oldCID = 'QmZ4tDuves1w52TmAwTB8uV3tn4ktzk2qc1K14jaa1r8vL';
  content = content.replace(oldCID, metadataCID);
  
  const fs = await import('fs');
  fs.writeFileSync(mintButtonPath, content);
  
  console.log('\n✅ Updated MintButton.tsx with new CID!');
  console.log('\n🎉 All done! Your NFT is on IPFS and your code is updated!');
}

uploadNFT().catch(console.error);
EOF

# Run the upload
node /tmp/upload-nft.mjs

echo ""
echo "🎉 Success! Your NFT is now on IPFS!"
echo "   Check http://localhost:3000 to see your updated site!"
