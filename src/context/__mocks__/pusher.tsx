class MockPusher {
  channels: Record<string, MockChannel>;

  constructor(appKey: string, options: { cluster: string }) {
    this.channels = {};
  }

  subscribe(channelName: string) {
    if (!this.channels[channelName]) {
      this.channels[channelName] = new MockChannel(channelName);
    }
    return this.channels[channelName];
  }

  unsubscribe(channelName: string) {
    delete this.channels[channelName];
  }

  disconnect() {
    this.channels = {};
  }
}

class MockChannel {
  name: string;
  events: Record<string, ((d: any) => void)[]>;

  constructor(name: string) {
    this.name = name;
    this.events = {};
  }

  bind(eventName: string, callback: () => void) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);
  }

  unbind(eventName: string, callback: () => void) {
    if (this.events[eventName]) {
      this.events[eventName] = this.events[eventName].filter((cb) => cb !== callback);
    }
  }

  trigger(eventName: string, data: any) {
    if (this.events[eventName]) {
      this.events[eventName].forEach((callback) => callback(data));
    }
  }
}

const mockPusher = new MockPusher('mockAppKey', { cluster: 'mockCluster' });

export default mockPusher;
