const { CdktfProviderProject } = require("@cdktf/provider-project");
const project = new CdktfProviderProject({
  authorName: 'fluxcd',
  packageName: 'rhizo-co-terraform-provider-fluxcd-flux',
  githubNamespace: 'rhizo-co',
  useCustomGithubRunner: false,
  terraformProvider: "fluxcd/flux@~> 1.6.4",
  cdktfVersion: "0.20.12",
  constructsVersion: "10.4.2",
  minNodeVersion: "20.17.0",
  jsiiVersion: "^5.0.1",
  devDeps: ["@cdktf/provider-project@^0.2.95"],
});


project.synth();
