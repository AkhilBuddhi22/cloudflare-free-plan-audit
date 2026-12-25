export default {
    async fetch(request) {
        const url = new URL(request.url);

        if (url.pathname === "/health") {
            return Response.json({
                status: "healthy",
                service: "Cloudflare Workers",
                timestamp: new Date().toISOString()
            });
        }

        return Response.json({
            project: "Cloudflare Free Plan Audit",
            service: "Cloudflare Workers",
            plan: "Free",
            status: "operational",
            message: "Serverless deployment successful",
            timestamp: new Date().toISOString()
        });
    }
};
