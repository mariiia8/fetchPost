const { fetchPost } = require('./api');

describe('fetchPost function', () => {
  test('should return post object for id = 1', async () => {
    const result = await fetchPost(1);
    expect(result).toEqual({ id: 1, title: 'First Post' });
  });

  test('should throw error for unknown id', async () => {
    await expect(fetchPost(2)).rejects.toThrow('Post not found');
  });

  test('should have title with correct length', async () => {
    const result = await fetchPost(1);
    expect(result.title).toHaveLength(10); 
    expect(result.title.length).toBe(10);
  });
});