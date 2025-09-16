"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_route_1 = __importDefault(require("./user.route"));
const booking_route_1 = __importDefault(require("./booking.route"));
const room_route_1 = __importDefault(require("./room.route"));
const auth_route_1 = __importDefault(require("./auth.route"));
exports.default = (app) => {
    const router = app;
    router.use('/user', user_route_1.default);
    router.use(booking_route_1.default);
    router.use(room_route_1.default);
    router.use(auth_route_1.default);
};
//# sourceMappingURL=root.route.js.map