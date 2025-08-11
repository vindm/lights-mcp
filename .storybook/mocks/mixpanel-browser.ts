const mixpanelMock = {
  init: (..._args: unknown[]) => {},
  track: (..._args: unknown[]) => {},
  identify: (..._args: unknown[]) => {},
  people: {
    set: (..._args: unknown[]) => {}
  },
  reset: (..._args: unknown[]) => {},
  track_pageview: (..._args: unknown[]) => {}
};

export default mixpanelMock;
