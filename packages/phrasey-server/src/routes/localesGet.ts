import { createPhraseyServerRoute } from "../route.js";

export const schemaGetRoute = createPhraseyServerRoute((server) => {
    server.server.route({
        method: "GET",
        path: "/locales/get",
        handler: async () => {
            const locales = server.state.getLocales();
            return { success: true, locales: locales.json() };
        },
    });
});
