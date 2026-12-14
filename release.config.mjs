export default {
  branches: ['stable', { name: 'master', prerelease: 'beta', channel: 'beta' }],
  plugins: [
    ['@semantic-release/commit-analyzer', { preset: 'conventionalcommits' }],
    ['@semantic-release/release-notes-generator', { preset: 'conventionalcommits' }],
    [
      '@semantic-release/exec',
      {
        verifyReleaseCmd:
          'test "$SEMANTIC_RELEASE_DRY_RUN" = true || ' +
          '(test "<%= nextRelease.version %>" = "$SEMANTIC_RELEASE_EXPECTED_VERSION" && ' +
          'test "<%= nextRelease.gitHead %>" = "$SEMANTIC_RELEASE_EXPECTED_GIT_HEAD")',
      },
    ],
    [
      '@semantic-release/github',
      {
        successComment: false,
        failComment: false,
        releasedLabels: false,
      },
    ],
  ],
}
