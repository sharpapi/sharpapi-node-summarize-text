const { SharpApiSummarizeTextService } = require('../src');
const { version } = require('../package.json');

const statusUrl = 'https://sharpapi.com/api/v1/content/summarize/job/status/abc';

describe('SharpApiSummarizeTextService', () => {
  let service;
  let makeRequest;

  beforeEach(() => {
    service = new SharpApiSummarizeTextService('test-api-key');
    makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: statusUrl } });
  });

  test('posts the content to /content/summarize and returns the status URL', async () => {
    const result = await service.summarizeText('A long article.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/summarize', { content: 'A long article.' });
    expect(result).toBe(statusUrl);
  });

  test('sends the optional language, max length, voice tone and context', async () => {
    await service.summarizeText('A long article.', 'French', 300, 'neutral', 'For a newsletter');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/summarize', {
      content: 'A long article.',
      language: 'French',
      max_length: 300,
      voice_tone: 'neutral',
      context: 'For a newsletter',
    });
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-summarize-text/${version}`);
  });
});
