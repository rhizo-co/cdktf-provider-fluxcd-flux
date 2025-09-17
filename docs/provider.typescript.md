# `provider` Submodule <a name="`provider` Submodule" id="rhizo-co-terraform-provider-fluxcd-flux.provider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### FluxProvider <a name="FluxProvider" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider"></a>

Represents a {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs flux}.

#### Initializers <a name="Initializers" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.Initializer"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

new provider.FluxProvider(scope: Construct, id: string, config?: FluxProviderConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.Initializer.parameter.config">config</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig">FluxProviderConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.Initializer.parameter.config"></a>

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig">FluxProviderConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.resetAlias">resetAlias</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.resetGit">resetGit</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.resetKubernetes">resetKubernetes</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `addOverride` <a name="addOverride" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `resetAlias` <a name="resetAlias" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.resetAlias"></a>

```typescript
public resetAlias(): void
```

##### `resetGit` <a name="resetGit" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.resetGit"></a>

```typescript
public resetGit(): void
```

##### `resetKubernetes` <a name="resetKubernetes" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.resetKubernetes"></a>

```typescript
public resetKubernetes(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isTerraformProvider">isTerraformProvider</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTF code for importing a FluxProvider resource upon running "cdktf plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isConstruct"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

provider.FluxProvider.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isTerraformElement"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

provider.FluxProvider.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformProvider` <a name="isTerraformProvider" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isTerraformProvider"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

provider.FluxProvider.isTerraformProvider(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.isTerraformProvider.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.generateConfigForImport"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

provider.FluxProvider.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTF code for importing a FluxProvider resource upon running "cdktf plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the FluxProvider to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing FluxProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktf.TerraformProvider

? Optional instance of the provider where the FluxProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.cdktfStack">cdktfStack</a></code> | <code>cdktf.TerraformStack</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.metaAttributes">metaAttributes</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktf.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.terraformProviderSource">terraformProviderSource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.alias">alias</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.aliasInput">aliasInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.gitInput">gitInput</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit">FluxProviderGit</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.kubernetesInput">kubernetesInput</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes">FluxProviderKubernetes</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.git">git</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit">FluxProviderGit</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.kubernetes">kubernetes</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes">FluxProviderKubernetes</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktf.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `metaAttributes`<sup>Required</sup> <a name="metaAttributes" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.metaAttributes"></a>

```typescript
public readonly metaAttributes: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktf.TerraformProviderGeneratorMetadata

---

##### `terraformProviderSource`<sup>Optional</sup> <a name="terraformProviderSource" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.terraformProviderSource"></a>

```typescript
public readonly terraformProviderSource: string;
```

- *Type:* string

---

##### `alias`<sup>Optional</sup> <a name="alias" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.alias"></a>

```typescript
public readonly alias: string;
```

- *Type:* string

---

##### `aliasInput`<sup>Optional</sup> <a name="aliasInput" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.aliasInput"></a>

```typescript
public readonly aliasInput: string;
```

- *Type:* string

---

##### `gitInput`<sup>Optional</sup> <a name="gitInput" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.gitInput"></a>

```typescript
public readonly gitInput: FluxProviderGit;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit">FluxProviderGit</a>

---

##### `kubernetesInput`<sup>Optional</sup> <a name="kubernetesInput" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.kubernetesInput"></a>

```typescript
public readonly kubernetesInput: FluxProviderKubernetes;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes">FluxProviderKubernetes</a>

---

##### `git`<sup>Optional</sup> <a name="git" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.git"></a>

```typescript
public readonly git: FluxProviderGit;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit">FluxProviderGit</a>

---

##### `kubernetes`<sup>Optional</sup> <a name="kubernetes" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.kubernetes"></a>

```typescript
public readonly kubernetes: FluxProviderKubernetes;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes">FluxProviderKubernetes</a>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProvider.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### FluxProviderConfig <a name="FluxProviderConfig" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig"></a>

#### Initializer <a name="Initializer" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig.Initializer"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

const fluxProviderConfig: provider.FluxProviderConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig.property.alias">alias</a></code> | <code>string</code> | Alias name. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig.property.git">git</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit">FluxProviderGit</a></code> | Configuration block with settings for Git. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig.property.kubernetes">kubernetes</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes">FluxProviderKubernetes</a></code> | Configuration block with settings for Kubernetes. |

---

##### `alias`<sup>Optional</sup> <a name="alias" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig.property.alias"></a>

```typescript
public readonly alias: string;
```

- *Type:* string

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#alias FluxProvider#alias}

---

##### `git`<sup>Optional</sup> <a name="git" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig.property.git"></a>

```typescript
public readonly git: FluxProviderGit;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit">FluxProviderGit</a>

Configuration block with settings for Git.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#git FluxProvider#git}

---

##### `kubernetes`<sup>Optional</sup> <a name="kubernetes" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderConfig.property.kubernetes"></a>

```typescript
public readonly kubernetes: FluxProviderKubernetes;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes">FluxProviderKubernetes</a>

Configuration block with settings for Kubernetes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#kubernetes FluxProvider#kubernetes}

---

### FluxProviderGit <a name="FluxProviderGit" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit"></a>

#### Initializer <a name="Initializer" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.Initializer"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

const fluxProviderGit: provider.FluxProviderGit = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.url">url</a></code> | <code>string</code> | Url of Git repository to bootstrap from. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.authorEmail">authorEmail</a></code> | <code>string</code> | Author email for Git commits. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.authorName">authorName</a></code> | <code>string</code> | Author name for Git commits. Defaults to `Flux`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.branch">branch</a></code> | <code>string</code> | Branch of the repository to reconcile from. Defaults to `main`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.commitMessageAppendix">commitMessageAppendix</a></code> | <code>string</code> | String to add to the commit messages. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.gpgKeyId">gpgKeyId</a></code> | <code>string</code> | Key id for selecting a particular GPG key. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.gpgKeyRing">gpgKeyRing</a></code> | <code>string</code> | Path to the GPG key ring for signing commits. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.gpgPassphrase">gpgPassphrase</a></code> | <code>string</code> | Passphrase for decrypting GPG private key. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.http">http</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp">FluxProviderGitHttp</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#http FluxProvider#http}. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.ssh">ssh</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh">FluxProviderGitSsh</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#ssh FluxProvider#ssh}. |

---

##### `url`<sup>Required</sup> <a name="url" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

Url of Git repository to bootstrap from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#url FluxProvider#url}

---

##### `authorEmail`<sup>Optional</sup> <a name="authorEmail" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.authorEmail"></a>

```typescript
public readonly authorEmail: string;
```

- *Type:* string

Author email for Git commits.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#author_email FluxProvider#author_email}

---

##### `authorName`<sup>Optional</sup> <a name="authorName" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.authorName"></a>

```typescript
public readonly authorName: string;
```

- *Type:* string

Author name for Git commits. Defaults to `Flux`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#author_name FluxProvider#author_name}

---

##### `branch`<sup>Optional</sup> <a name="branch" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.branch"></a>

```typescript
public readonly branch: string;
```

- *Type:* string

Branch of the repository to reconcile from. Defaults to `main`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#branch FluxProvider#branch}

---

##### `commitMessageAppendix`<sup>Optional</sup> <a name="commitMessageAppendix" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.commitMessageAppendix"></a>

```typescript
public readonly commitMessageAppendix: string;
```

- *Type:* string

String to add to the commit messages.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#commit_message_appendix FluxProvider#commit_message_appendix}

---

##### `gpgKeyId`<sup>Optional</sup> <a name="gpgKeyId" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.gpgKeyId"></a>

```typescript
public readonly gpgKeyId: string;
```

- *Type:* string

Key id for selecting a particular GPG key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#gpg_key_id FluxProvider#gpg_key_id}

---

##### `gpgKeyRing`<sup>Optional</sup> <a name="gpgKeyRing" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.gpgKeyRing"></a>

```typescript
public readonly gpgKeyRing: string;
```

- *Type:* string

Path to the GPG key ring for signing commits.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#gpg_key_ring FluxProvider#gpg_key_ring}

---

##### `gpgPassphrase`<sup>Optional</sup> <a name="gpgPassphrase" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.gpgPassphrase"></a>

```typescript
public readonly gpgPassphrase: string;
```

- *Type:* string

Passphrase for decrypting GPG private key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#gpg_passphrase FluxProvider#gpg_passphrase}

---

##### `http`<sup>Optional</sup> <a name="http" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.http"></a>

```typescript
public readonly http: FluxProviderGitHttp;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp">FluxProviderGitHttp</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#http FluxProvider#http}.

---

##### `ssh`<sup>Optional</sup> <a name="ssh" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGit.property.ssh"></a>

```typescript
public readonly ssh: FluxProviderGitSsh;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh">FluxProviderGitSsh</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#ssh FluxProvider#ssh}.

---

### FluxProviderGitHttp <a name="FluxProviderGitHttp" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp"></a>

#### Initializer <a name="Initializer" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.Initializer"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

const fluxProviderGitHttp: provider.FluxProviderGitHttp = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.property.allowInsecureHttp">allowInsecureHttp</a></code> | <code>boolean \| cdktf.IResolvable</code> | Allows http Git url connections. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.property.certificateAuthority">certificateAuthority</a></code> | <code>string</code> | Certificate authority to validate self-signed certificates. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.property.password">password</a></code> | <code>string</code> | Password for basic authentication. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.property.username">username</a></code> | <code>string</code> | Username for basic authentication. |

---

##### `allowInsecureHttp`<sup>Optional</sup> <a name="allowInsecureHttp" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.property.allowInsecureHttp"></a>

```typescript
public readonly allowInsecureHttp: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

Allows http Git url connections.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#allow_insecure_http FluxProvider#allow_insecure_http}

---

##### `certificateAuthority`<sup>Optional</sup> <a name="certificateAuthority" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.property.certificateAuthority"></a>

```typescript
public readonly certificateAuthority: string;
```

- *Type:* string

Certificate authority to validate self-signed certificates.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#certificate_authority FluxProvider#certificate_authority}

---

##### `password`<sup>Optional</sup> <a name="password" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.property.password"></a>

```typescript
public readonly password: string;
```

- *Type:* string

Password for basic authentication.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#password FluxProvider#password}

---

##### `username`<sup>Optional</sup> <a name="username" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitHttp.property.username"></a>

```typescript
public readonly username: string;
```

- *Type:* string

Username for basic authentication.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#username FluxProvider#username}

---

### FluxProviderGitSsh <a name="FluxProviderGitSsh" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh"></a>

#### Initializer <a name="Initializer" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.Initializer"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

const fluxProviderGitSsh: provider.FluxProviderGitSsh = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.property.hostkeyAlgos">hostkeyAlgos</a></code> | <code>string[]</code> | The list of hostkey algorithms to use for ssh connections, arranged from most preferred to the least. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.property.password">password</a></code> | <code>string</code> | Password of the SSH private key. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.property.privateKey">privateKey</a></code> | <code>string</code> | Private key used for authenticating to the Git SSH server. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.property.username">username</a></code> | <code>string</code> | Username for Git SSH server. |

---

##### `hostkeyAlgos`<sup>Optional</sup> <a name="hostkeyAlgos" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.property.hostkeyAlgos"></a>

```typescript
public readonly hostkeyAlgos: string[];
```

- *Type:* string[]

The list of hostkey algorithms to use for ssh connections, arranged from most preferred to the least.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#hostkey_algos FluxProvider#hostkey_algos}

---

##### `password`<sup>Optional</sup> <a name="password" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.property.password"></a>

```typescript
public readonly password: string;
```

- *Type:* string

Password of the SSH private key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#password FluxProvider#password}

---

##### `privateKey`<sup>Optional</sup> <a name="privateKey" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.property.privateKey"></a>

```typescript
public readonly privateKey: string;
```

- *Type:* string

Private key used for authenticating to the Git SSH server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#private_key FluxProvider#private_key}

---

##### `username`<sup>Optional</sup> <a name="username" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderGitSsh.property.username"></a>

```typescript
public readonly username: string;
```

- *Type:* string

Username for Git SSH server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#username FluxProvider#username}

---

### FluxProviderKubernetes <a name="FluxProviderKubernetes" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes"></a>

#### Initializer <a name="Initializer" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.Initializer"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

const fluxProviderKubernetes: provider.FluxProviderKubernetes = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.clientCertificate">clientCertificate</a></code> | <code>string</code> | PEM-encoded client certificate for TLS authentication. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.clientKey">clientKey</a></code> | <code>string</code> | PEM-encoded client certificate key for TLS authentication. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.clusterCaCertificate">clusterCaCertificate</a></code> | <code>string</code> | PEM-encoded root certificates bundle for TLS authentication. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configContext">configContext</a></code> | <code>string</code> | Context to choose from the config file. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configContextAuthInfo">configContextAuthInfo</a></code> | <code>string</code> | Authentication info context of the kube config (name of the kubeconfig user, `--user` flag in `kubectl`). |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configContextCluster">configContextCluster</a></code> | <code>string</code> | Cluster context of the kube config (name of the kubeconfig cluster, `--cluster` flag in `kubectl`). |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configPath">configPath</a></code> | <code>string</code> | Path to the kube config file. Can be set with KUBE_CONFIG_PATH. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configPaths">configPaths</a></code> | <code>string[]</code> | A list of paths to kube config files. Can be set with KUBE_CONFIG_PATHS environment variable. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.exec">exec</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec">FluxProviderKubernetesExec</a></code> | Kubernetes client authentication exec plugin configuration. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.host">host</a></code> | <code>string</code> | The hostname (in form of URI) of Kubernetes master. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.insecure">insecure</a></code> | <code>boolean \| cdktf.IResolvable</code> | Whether server should be accessed without verifying the TLS certificate. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.password">password</a></code> | <code>string</code> | The password to use for HTTP basic authentication when accessing the Kubernetes master endpoint. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.proxyUrl">proxyUrl</a></code> | <code>string</code> | URL to the proxy to be used for all API requests. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.token">token</a></code> | <code>string</code> | Token to authenticate an service account. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.username">username</a></code> | <code>string</code> | The username to use for HTTP basic authentication when accessing the Kubernetes master endpoint. |

---

##### `clientCertificate`<sup>Optional</sup> <a name="clientCertificate" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.clientCertificate"></a>

```typescript
public readonly clientCertificate: string;
```

- *Type:* string

PEM-encoded client certificate for TLS authentication.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#client_certificate FluxProvider#client_certificate}

---

##### `clientKey`<sup>Optional</sup> <a name="clientKey" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.clientKey"></a>

```typescript
public readonly clientKey: string;
```

- *Type:* string

PEM-encoded client certificate key for TLS authentication.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#client_key FluxProvider#client_key}

---

##### `clusterCaCertificate`<sup>Optional</sup> <a name="clusterCaCertificate" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.clusterCaCertificate"></a>

```typescript
public readonly clusterCaCertificate: string;
```

- *Type:* string

PEM-encoded root certificates bundle for TLS authentication.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#cluster_ca_certificate FluxProvider#cluster_ca_certificate}

---

##### `configContext`<sup>Optional</sup> <a name="configContext" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configContext"></a>

```typescript
public readonly configContext: string;
```

- *Type:* string

Context to choose from the config file.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#config_context FluxProvider#config_context}

---

##### `configContextAuthInfo`<sup>Optional</sup> <a name="configContextAuthInfo" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configContextAuthInfo"></a>

```typescript
public readonly configContextAuthInfo: string;
```

- *Type:* string

Authentication info context of the kube config (name of the kubeconfig user, `--user` flag in `kubectl`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#config_context_auth_info FluxProvider#config_context_auth_info}

---

##### `configContextCluster`<sup>Optional</sup> <a name="configContextCluster" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configContextCluster"></a>

```typescript
public readonly configContextCluster: string;
```

- *Type:* string

Cluster context of the kube config (name of the kubeconfig cluster, `--cluster` flag in `kubectl`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#config_context_cluster FluxProvider#config_context_cluster}

---

##### `configPath`<sup>Optional</sup> <a name="configPath" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configPath"></a>

```typescript
public readonly configPath: string;
```

- *Type:* string

Path to the kube config file. Can be set with KUBE_CONFIG_PATH.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#config_path FluxProvider#config_path}

---

##### `configPaths`<sup>Optional</sup> <a name="configPaths" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.configPaths"></a>

```typescript
public readonly configPaths: string[];
```

- *Type:* string[]

A list of paths to kube config files. Can be set with KUBE_CONFIG_PATHS environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#config_paths FluxProvider#config_paths}

---

##### `exec`<sup>Optional</sup> <a name="exec" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.exec"></a>

```typescript
public readonly exec: FluxProviderKubernetesExec;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec">FluxProviderKubernetesExec</a>

Kubernetes client authentication exec plugin configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#exec FluxProvider#exec}

---

##### `host`<sup>Optional</sup> <a name="host" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.host"></a>

```typescript
public readonly host: string;
```

- *Type:* string

The hostname (in form of URI) of Kubernetes master.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#host FluxProvider#host}

---

##### `insecure`<sup>Optional</sup> <a name="insecure" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.insecure"></a>

```typescript
public readonly insecure: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

Whether server should be accessed without verifying the TLS certificate.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#insecure FluxProvider#insecure}

---

##### `password`<sup>Optional</sup> <a name="password" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.password"></a>

```typescript
public readonly password: string;
```

- *Type:* string

The password to use for HTTP basic authentication when accessing the Kubernetes master endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#password FluxProvider#password}

---

##### `proxyUrl`<sup>Optional</sup> <a name="proxyUrl" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.proxyUrl"></a>

```typescript
public readonly proxyUrl: string;
```

- *Type:* string

URL to the proxy to be used for all API requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#proxy_url FluxProvider#proxy_url}

---

##### `token`<sup>Optional</sup> <a name="token" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

Token to authenticate an service account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#token FluxProvider#token}

---

##### `username`<sup>Optional</sup> <a name="username" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetes.property.username"></a>

```typescript
public readonly username: string;
```

- *Type:* string

The username to use for HTTP basic authentication when accessing the Kubernetes master endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#username FluxProvider#username}

---

### FluxProviderKubernetesExec <a name="FluxProviderKubernetesExec" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec"></a>

#### Initializer <a name="Initializer" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.Initializer"></a>

```typescript
import { provider } from 'rhizo-co-terraform-provider-fluxcd-flux'

const fluxProviderKubernetesExec: provider.FluxProviderKubernetesExec = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.property.apiVersion">apiVersion</a></code> | <code>string</code> | Kubernetes client authentication API Version. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.property.command">command</a></code> | <code>string</code> | Client authentication exec command. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.property.args">args</a></code> | <code>string[]</code> | Client authentication exec command arguments. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Client authentication exec environment variables. |

---

##### `apiVersion`<sup>Required</sup> <a name="apiVersion" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.property.apiVersion"></a>

```typescript
public readonly apiVersion: string;
```

- *Type:* string

Kubernetes client authentication API Version.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#api_version FluxProvider#api_version}

---

##### `command`<sup>Required</sup> <a name="command" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.property.command"></a>

```typescript
public readonly command: string;
```

- *Type:* string

Client authentication exec command.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#command FluxProvider#command}

---

##### `args`<sup>Optional</sup> <a name="args" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.property.args"></a>

```typescript
public readonly args: string[];
```

- *Type:* string[]

Client authentication exec command arguments.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#args FluxProvider#args}

---

##### `env`<sup>Optional</sup> <a name="env" id="rhizo-co-terraform-provider-fluxcd-flux.provider.FluxProviderKubernetesExec.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Client authentication exec environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs#env FluxProvider#env}

---



