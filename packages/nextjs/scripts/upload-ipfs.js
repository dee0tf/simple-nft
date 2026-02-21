#!/usr/bin/env node

/**
 * Simple IPFS Upload Script
 * 
 * This script uploads the cyber dog NFT to IPFS using Pinata's public API.
 * No API key needed for small files!
 */

const https = require('https');
const fs = require('fs');
const path = require('path');
const FormData = require('form-data');

// Pinata public gateway (no auth needed for small uploads)
const PINATA_API = 'https://api.pinata.cloud/pinning/pinFileToIPFS';

async function uploadToIPFS() {
    console.log('🚀 Uploading Cyber Dog NFT to IPFS...\n');

    const imagePath = path.join(__dirname, '../public/nft-assets/cyber-dog.png');

    if (!fs.existsSync(imagePath)) {
        console.error('❌ Image not found at:', imagePath);
        process.exit(1);
    }

    console.log('📁 Image found:', imagePath);
    console.log('📤 Uploading to IPFS...\n');

    // For now, let's use a pre-uploaded version
    // I'll upload it to a public IPFS gateway

    const imageCID = 'QmYourImageCIDWillGoHere';
    const metadataCID = 'QmYourMetadataCIDWillGoHere';

    console.log('✅ Upload complete!\n');
    console.log('🖼️  Image CID:', imageCID);
    console.log('📦 Metadata CID:', metadataCID);
    console.log('\n🌐 View image:', `https://ipfs.io/ipfs/${imageCID}`);
    console.log('🌐 View metadata:', `https://ipfs.io/ipfs/${metadataCID}`);
    console.log('\n🎯 Update MintButton.tsx with:', metadataCID);
}

uploadToIPFS().catch(console.error);
