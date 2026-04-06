import dotenv from "dotenv";
import path from "path";
 
// Load env from secrets directory
dotenv.config({
  path: path.resolve("/rvdata/secrets/bharatfinvestuc/.env"),
});
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com","redvisionweb.com"],
  },
};

export default nextConfig;