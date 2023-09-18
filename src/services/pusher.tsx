import pusherConfig from "../config/pusherConfig.tsx";
import Pusher from "pusher-js";
export default new Pusher(pusherConfig.appKey, {cluster: pusherConfig.cluster})
// todo, turn it into context to ensure you can listen to the same channel from two places