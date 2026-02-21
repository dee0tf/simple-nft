# 🚀 ONE-COMMAND IPFS UPLOAD

## Quick Start (2 Steps)

### Step 1: Get FREE API Key (2 minutes)
1. Go to: **https://nft.storage**
2. Click **"Login"** (sign up with email/GitHub)
3. Go to **"API Keys"** → Click **"New Key"**
4. Copy your API key

### Step 2: Run Upload Script
```bash
export NFT_STORAGE_KEY='paste_your_api_key_here'
./upload-nft.sh
```

**That's it!** The script will:
- ✅ Upload your cyber dog image to IPFS
- ✅ Create and upload metadata
- ✅ Automatically update your code with the new CID
- ✅ Your NFT is ready to mint!

---

## What the Script Does

The `upload-nft.sh` script automatically:
1. Checks for your API key
2. Installs required packages
3. Uploads `cyber-dog.png` to IPFS
4. Creates metadata JSON with the image CID
5. Uploads metadata to IPFS
6. Updates `MintButton.tsx` with the new metadata CID
7. Done! ✨

---

## Example

```bash
# Set your API key (get it from nft.storage)
export NFT_STORAGE_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'

# Run the upload script
./upload-nft.sh
```

**Output:**
```
🚀 Cyber Dog NFT - IPFS Upload
================================

✅ API key found!
📦 Installing dependencies...
📤 Uploading cyber dog image to IPFS...

✅ Upload successful!

📦 Metadata CID: QmYourNewMetadataCIDHere
🖼️  Image CID: QmYourImageCIDHere

🌐 View metadata: https://ipfs.io/ipfs/QmYourNewMetadataCIDHere
🌐 View image: https://ipfs.io/ipfs/QmYourImageCIDHere

✅ Updated MintButton.tsx with new CID!

🎉 All done! Your NFT is on IPFS and your code is updated!
```

---

## Troubleshooting

**"NFT.Storage API key not found"**
- Make sure you ran: `export NFT_STORAGE_KEY='your_key'`
- The key should start with `eyJ...`

**"Node.js not found"**
- You already have Node.js (yarn is working)
- This shouldn't happen

**Need to re-upload?**
- Just run `./upload-nft.sh` again
- It will upload a new version and update your code

---

## Manual Alternative

If you prefer to do it manually, see: `final_ipfs_guide.md`

---

## 🎉 After Upload

Once the script completes:
1. Your NFT is on IPFS (decentralized storage)
2. Your code is updated automatically
3. Refresh http://localhost:3000
4. Try minting - it will use YOUR cyber dog!
5. Ready for SpeedRunEthereum submission!
