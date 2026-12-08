import { PhraseyServer } from "./index.js";

export type PhraseyServerRoute = (server: PhraseyServer) => void;

export const createPhraseyServerRoute = (route: PhraseyServerRoute) => route;
