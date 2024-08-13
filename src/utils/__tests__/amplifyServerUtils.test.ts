import { createServerRunner } from '@aws-amplify/adapter-nextjs';
import amplifyConfig from '../../../src/config/amplifyConfig';

jest.mock('@aws-amplify/adapter-nextjs', () => ({
  createServerRunner: jest.fn()
}));

jest.mock('../../../src/config/amplifyConfig', () => ({
  default: jest.fn()
}));

describe('amplifyServerUtils', () => {
  it('should export runWithAmplifyServerContext', () => {
    const mockRunWithAmplifyServerContext = jest.fn();
    (createServerRunner as jest.Mock).mockReturnValue({
      runWithAmplifyServerContext: mockRunWithAmplifyServerContext
    });

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { runWithAmplifyServerContext } = require('../amplifyServerUtils');

    expect(runWithAmplifyServerContext).toBe(mockRunWithAmplifyServerContext);
    expect(createServerRunner).toHaveBeenCalledWith({
      config: amplifyConfig
    });
  });
});
