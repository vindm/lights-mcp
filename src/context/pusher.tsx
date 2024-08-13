import Pusher from 'pusher-js';
import pusherConfig from '../config/pusherConfig';

export default new Pusher(pusherConfig.appKey, { cluster: pusherConfig.cluster });
// todo, turn it into context to ensure you can listen to the same channel from two places
