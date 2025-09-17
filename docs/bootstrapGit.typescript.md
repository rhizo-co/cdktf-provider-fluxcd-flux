# `bootstrapGit` Submodule <a name="`bootstrapGit` Submodule" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### BootstrapGit <a name="BootstrapGit" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit"></a>

Represents a {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git flux_bootstrap_git}.

#### Initializers <a name="Initializers" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.Initializer"></a>

```typescript
import { bootstrapGit } from 'rhizo-co-terraform-provider-fluxcd-flux'

new bootstrapGit.BootstrapGit(scope: Construct, id: string, config?: BootstrapGitConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.Initializer.parameter.config">config</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig">BootstrapGitConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.Initializer.parameter.config"></a>

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig">BootstrapGitConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.putTimeouts">putTimeouts</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetClusterDomain">resetClusterDomain</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetComponents">resetComponents</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetComponentsExtra">resetComponentsExtra</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetDeleteGitManifests">resetDeleteGitManifests</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetDisableSecretCreation">resetDisableSecretCreation</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetEmbeddedManifests">resetEmbeddedManifests</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetImagePullSecret">resetImagePullSecret</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetInterval">resetInterval</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetKeepNamespace">resetKeepNamespace</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetKustomizationOverride">resetKustomizationOverride</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetLogLevel">resetLogLevel</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetManifestsPath">resetManifestsPath</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetNamespace">resetNamespace</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetNetworkPolicy">resetNetworkPolicy</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetPath">resetPath</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetRecurseSubmodules">resetRecurseSubmodules</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetRegistry">resetRegistry</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetRegistryCredentials">resetRegistryCredentials</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetSecretName">resetSecretName</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetTimeouts">resetTimeouts</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetTolerationKeys">resetTolerationKeys</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetVersion">resetVersion</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetWatchAllNamespaces">resetWatchAllNamespaces</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `addOverride` <a name="addOverride" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addMoveTarget` <a name="addMoveTarget" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.importFrom.parameter.provider"></a>

- *Type:* cdktf.TerraformProvider

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using it's instance function.

###### `id`<sup>Required</sup> <a name="id" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putTimeouts` <a name="putTimeouts" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.putTimeouts"></a>

```typescript
public putTimeouts(value: BootstrapGitTimeouts): void
```

###### `value`<sup>Required</sup> <a name="value" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.putTimeouts.parameter.value"></a>

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts">BootstrapGitTimeouts</a>

---

##### `resetClusterDomain` <a name="resetClusterDomain" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetClusterDomain"></a>

```typescript
public resetClusterDomain(): void
```

##### `resetComponents` <a name="resetComponents" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetComponents"></a>

```typescript
public resetComponents(): void
```

##### `resetComponentsExtra` <a name="resetComponentsExtra" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetComponentsExtra"></a>

```typescript
public resetComponentsExtra(): void
```

##### `resetDeleteGitManifests` <a name="resetDeleteGitManifests" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetDeleteGitManifests"></a>

```typescript
public resetDeleteGitManifests(): void
```

##### `resetDisableSecretCreation` <a name="resetDisableSecretCreation" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetDisableSecretCreation"></a>

```typescript
public resetDisableSecretCreation(): void
```

##### `resetEmbeddedManifests` <a name="resetEmbeddedManifests" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetEmbeddedManifests"></a>

```typescript
public resetEmbeddedManifests(): void
```

##### `resetImagePullSecret` <a name="resetImagePullSecret" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetImagePullSecret"></a>

```typescript
public resetImagePullSecret(): void
```

##### `resetInterval` <a name="resetInterval" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetInterval"></a>

```typescript
public resetInterval(): void
```

##### `resetKeepNamespace` <a name="resetKeepNamespace" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetKeepNamespace"></a>

```typescript
public resetKeepNamespace(): void
```

##### `resetKustomizationOverride` <a name="resetKustomizationOverride" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetKustomizationOverride"></a>

```typescript
public resetKustomizationOverride(): void
```

##### `resetLogLevel` <a name="resetLogLevel" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetLogLevel"></a>

```typescript
public resetLogLevel(): void
```

##### `resetManifestsPath` <a name="resetManifestsPath" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetManifestsPath"></a>

```typescript
public resetManifestsPath(): void
```

##### `resetNamespace` <a name="resetNamespace" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetNamespace"></a>

```typescript
public resetNamespace(): void
```

##### `resetNetworkPolicy` <a name="resetNetworkPolicy" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetNetworkPolicy"></a>

```typescript
public resetNetworkPolicy(): void
```

##### `resetPath` <a name="resetPath" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetPath"></a>

```typescript
public resetPath(): void
```

##### `resetRecurseSubmodules` <a name="resetRecurseSubmodules" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetRecurseSubmodules"></a>

```typescript
public resetRecurseSubmodules(): void
```

##### `resetRegistry` <a name="resetRegistry" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetRegistry"></a>

```typescript
public resetRegistry(): void
```

##### `resetRegistryCredentials` <a name="resetRegistryCredentials" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetRegistryCredentials"></a>

```typescript
public resetRegistryCredentials(): void
```

##### `resetSecretName` <a name="resetSecretName" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetSecretName"></a>

```typescript
public resetSecretName(): void
```

##### `resetTimeouts` <a name="resetTimeouts" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetTimeouts"></a>

```typescript
public resetTimeouts(): void
```

##### `resetTolerationKeys` <a name="resetTolerationKeys" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetTolerationKeys"></a>

```typescript
public resetTolerationKeys(): void
```

##### `resetVersion` <a name="resetVersion" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetVersion"></a>

```typescript
public resetVersion(): void
```

##### `resetWatchAllNamespaces` <a name="resetWatchAllNamespaces" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.resetWatchAllNamespaces"></a>

```typescript
public resetWatchAllNamespaces(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTF code for importing a BootstrapGit resource upon running "cdktf plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isConstruct"></a>

```typescript
import { bootstrapGit } from 'rhizo-co-terraform-provider-fluxcd-flux'

bootstrapGit.BootstrapGit.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isTerraformElement"></a>

```typescript
import { bootstrapGit } from 'rhizo-co-terraform-provider-fluxcd-flux'

bootstrapGit.BootstrapGit.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isTerraformResource"></a>

```typescript
import { bootstrapGit } from 'rhizo-co-terraform-provider-fluxcd-flux'

bootstrapGit.BootstrapGit.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.generateConfigForImport"></a>

```typescript
import { bootstrapGit } from 'rhizo-co-terraform-provider-fluxcd-flux'

bootstrapGit.BootstrapGit.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTF code for importing a BootstrapGit resource upon running "cdktf plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the BootstrapGit to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing BootstrapGit that should be imported.

Refer to the {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktf.TerraformProvider

? Optional instance of the provider where the BootstrapGit to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.cdktfStack">cdktfStack</a></code> | <code>cdktf.TerraformStack</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktf.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.connection">connection</a></code> | <code>cdktf.SSHProvisionerConnection \| cdktf.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.count">count</a></code> | <code>number \| cdktf.TerraformCount</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.forEach">forEach</a></code> | <code>cdktf.ITerraformIterator</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.lifecycle">lifecycle</a></code> | <code>cdktf.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.provider">provider</a></code> | <code>cdktf.TerraformProvider</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.provisioners">provisioners</a></code> | <code>cdktf.FileProvisioner \| cdktf.LocalExecProvisioner \| cdktf.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.repositoryFiles">repositoryFiles</a></code> | <code>cdktf.StringMap</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.timeouts">timeouts</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference">BootstrapGitTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.clusterDomainInput">clusterDomainInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.componentsExtraInput">componentsExtraInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.componentsInput">componentsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.deleteGitManifestsInput">deleteGitManifestsInput</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.disableSecretCreationInput">disableSecretCreationInput</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.embeddedManifestsInput">embeddedManifestsInput</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.imagePullSecretInput">imagePullSecretInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.intervalInput">intervalInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.keepNamespaceInput">keepNamespaceInput</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.kustomizationOverrideInput">kustomizationOverrideInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.logLevelInput">logLevelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.manifestsPathInput">manifestsPathInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.namespaceInput">namespaceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.networkPolicyInput">networkPolicyInput</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.pathInput">pathInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.recurseSubmodulesInput">recurseSubmodulesInput</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.registryCredentialsInput">registryCredentialsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.registryInput">registryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.secretNameInput">secretNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.timeoutsInput">timeoutsInput</a></code> | <code>cdktf.IResolvable \| <a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts">BootstrapGitTimeouts</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.tolerationKeysInput">tolerationKeysInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.versionInput">versionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.watchAllNamespacesInput">watchAllNamespacesInput</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.clusterDomain">clusterDomain</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.components">components</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.componentsExtra">componentsExtra</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.deleteGitManifests">deleteGitManifests</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.disableSecretCreation">disableSecretCreation</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.embeddedManifests">embeddedManifests</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.imagePullSecret">imagePullSecret</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.interval">interval</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.keepNamespace">keepNamespace</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.kustomizationOverride">kustomizationOverride</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.logLevel">logLevel</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.manifestsPath">manifestsPath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.namespace">namespace</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.networkPolicy">networkPolicy</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.path">path</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.recurseSubmodules">recurseSubmodules</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.registry">registry</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.registryCredentials">registryCredentials</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.secretName">secretName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.tolerationKeys">tolerationKeys</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.version">version</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.watchAllNamespaces">watchAllNamespaces</a></code> | <code>boolean \| cdktf.IResolvable</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktf.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktf.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktf.SSHProvisionerConnection | cdktf.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktf.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktf.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktf.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktf.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.provisioners"></a>

```typescript
public readonly provisioners: FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner[];
```

- *Type:* cdktf.FileProvisioner | cdktf.LocalExecProvisioner | cdktf.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `repositoryFiles`<sup>Required</sup> <a name="repositoryFiles" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.repositoryFiles"></a>

```typescript
public readonly repositoryFiles: StringMap;
```

- *Type:* cdktf.StringMap

---

##### `timeouts`<sup>Required</sup> <a name="timeouts" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.timeouts"></a>

```typescript
public readonly timeouts: BootstrapGitTimeoutsOutputReference;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference">BootstrapGitTimeoutsOutputReference</a>

---

##### `clusterDomainInput`<sup>Optional</sup> <a name="clusterDomainInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.clusterDomainInput"></a>

```typescript
public readonly clusterDomainInput: string;
```

- *Type:* string

---

##### `componentsExtraInput`<sup>Optional</sup> <a name="componentsExtraInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.componentsExtraInput"></a>

```typescript
public readonly componentsExtraInput: string[];
```

- *Type:* string[]

---

##### `componentsInput`<sup>Optional</sup> <a name="componentsInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.componentsInput"></a>

```typescript
public readonly componentsInput: string[];
```

- *Type:* string[]

---

##### `deleteGitManifestsInput`<sup>Optional</sup> <a name="deleteGitManifestsInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.deleteGitManifestsInput"></a>

```typescript
public readonly deleteGitManifestsInput: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `disableSecretCreationInput`<sup>Optional</sup> <a name="disableSecretCreationInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.disableSecretCreationInput"></a>

```typescript
public readonly disableSecretCreationInput: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `embeddedManifestsInput`<sup>Optional</sup> <a name="embeddedManifestsInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.embeddedManifestsInput"></a>

```typescript
public readonly embeddedManifestsInput: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `imagePullSecretInput`<sup>Optional</sup> <a name="imagePullSecretInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.imagePullSecretInput"></a>

```typescript
public readonly imagePullSecretInput: string;
```

- *Type:* string

---

##### `intervalInput`<sup>Optional</sup> <a name="intervalInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.intervalInput"></a>

```typescript
public readonly intervalInput: string;
```

- *Type:* string

---

##### `keepNamespaceInput`<sup>Optional</sup> <a name="keepNamespaceInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.keepNamespaceInput"></a>

```typescript
public readonly keepNamespaceInput: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `kustomizationOverrideInput`<sup>Optional</sup> <a name="kustomizationOverrideInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.kustomizationOverrideInput"></a>

```typescript
public readonly kustomizationOverrideInput: string;
```

- *Type:* string

---

##### `logLevelInput`<sup>Optional</sup> <a name="logLevelInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.logLevelInput"></a>

```typescript
public readonly logLevelInput: string;
```

- *Type:* string

---

##### `manifestsPathInput`<sup>Optional</sup> <a name="manifestsPathInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.manifestsPathInput"></a>

```typescript
public readonly manifestsPathInput: string;
```

- *Type:* string

---

##### `namespaceInput`<sup>Optional</sup> <a name="namespaceInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.namespaceInput"></a>

```typescript
public readonly namespaceInput: string;
```

- *Type:* string

---

##### `networkPolicyInput`<sup>Optional</sup> <a name="networkPolicyInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.networkPolicyInput"></a>

```typescript
public readonly networkPolicyInput: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `pathInput`<sup>Optional</sup> <a name="pathInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.pathInput"></a>

```typescript
public readonly pathInput: string;
```

- *Type:* string

---

##### `recurseSubmodulesInput`<sup>Optional</sup> <a name="recurseSubmodulesInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.recurseSubmodulesInput"></a>

```typescript
public readonly recurseSubmodulesInput: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `registryCredentialsInput`<sup>Optional</sup> <a name="registryCredentialsInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.registryCredentialsInput"></a>

```typescript
public readonly registryCredentialsInput: string;
```

- *Type:* string

---

##### `registryInput`<sup>Optional</sup> <a name="registryInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.registryInput"></a>

```typescript
public readonly registryInput: string;
```

- *Type:* string

---

##### `secretNameInput`<sup>Optional</sup> <a name="secretNameInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.secretNameInput"></a>

```typescript
public readonly secretNameInput: string;
```

- *Type:* string

---

##### `timeoutsInput`<sup>Optional</sup> <a name="timeoutsInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.timeoutsInput"></a>

```typescript
public readonly timeoutsInput: IResolvable | BootstrapGitTimeouts;
```

- *Type:* cdktf.IResolvable | <a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts">BootstrapGitTimeouts</a>

---

##### `tolerationKeysInput`<sup>Optional</sup> <a name="tolerationKeysInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.tolerationKeysInput"></a>

```typescript
public readonly tolerationKeysInput: string[];
```

- *Type:* string[]

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.versionInput"></a>

```typescript
public readonly versionInput: string;
```

- *Type:* string

---

##### `watchAllNamespacesInput`<sup>Optional</sup> <a name="watchAllNamespacesInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.watchAllNamespacesInput"></a>

```typescript
public readonly watchAllNamespacesInput: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `clusterDomain`<sup>Required</sup> <a name="clusterDomain" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.clusterDomain"></a>

```typescript
public readonly clusterDomain: string;
```

- *Type:* string

---

##### `components`<sup>Required</sup> <a name="components" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.components"></a>

```typescript
public readonly components: string[];
```

- *Type:* string[]

---

##### `componentsExtra`<sup>Required</sup> <a name="componentsExtra" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.componentsExtra"></a>

```typescript
public readonly componentsExtra: string[];
```

- *Type:* string[]

---

##### `deleteGitManifests`<sup>Required</sup> <a name="deleteGitManifests" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.deleteGitManifests"></a>

```typescript
public readonly deleteGitManifests: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `disableSecretCreation`<sup>Required</sup> <a name="disableSecretCreation" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.disableSecretCreation"></a>

```typescript
public readonly disableSecretCreation: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `embeddedManifests`<sup>Required</sup> <a name="embeddedManifests" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.embeddedManifests"></a>

```typescript
public readonly embeddedManifests: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `imagePullSecret`<sup>Required</sup> <a name="imagePullSecret" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.imagePullSecret"></a>

```typescript
public readonly imagePullSecret: string;
```

- *Type:* string

---

##### `interval`<sup>Required</sup> <a name="interval" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.interval"></a>

```typescript
public readonly interval: string;
```

- *Type:* string

---

##### `keepNamespace`<sup>Required</sup> <a name="keepNamespace" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.keepNamespace"></a>

```typescript
public readonly keepNamespace: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `kustomizationOverride`<sup>Required</sup> <a name="kustomizationOverride" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.kustomizationOverride"></a>

```typescript
public readonly kustomizationOverride: string;
```

- *Type:* string

---

##### `logLevel`<sup>Required</sup> <a name="logLevel" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.logLevel"></a>

```typescript
public readonly logLevel: string;
```

- *Type:* string

---

##### `manifestsPath`<sup>Required</sup> <a name="manifestsPath" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.manifestsPath"></a>

```typescript
public readonly manifestsPath: string;
```

- *Type:* string

---

##### `namespace`<sup>Required</sup> <a name="namespace" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.namespace"></a>

```typescript
public readonly namespace: string;
```

- *Type:* string

---

##### `networkPolicy`<sup>Required</sup> <a name="networkPolicy" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.networkPolicy"></a>

```typescript
public readonly networkPolicy: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `path`<sup>Required</sup> <a name="path" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

---

##### `recurseSubmodules`<sup>Required</sup> <a name="recurseSubmodules" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.recurseSubmodules"></a>

```typescript
public readonly recurseSubmodules: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

##### `registry`<sup>Required</sup> <a name="registry" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.registry"></a>

```typescript
public readonly registry: string;
```

- *Type:* string

---

##### `registryCredentials`<sup>Required</sup> <a name="registryCredentials" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.registryCredentials"></a>

```typescript
public readonly registryCredentials: string;
```

- *Type:* string

---

##### `secretName`<sup>Required</sup> <a name="secretName" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.secretName"></a>

```typescript
public readonly secretName: string;
```

- *Type:* string

---

##### `tolerationKeys`<sup>Required</sup> <a name="tolerationKeys" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.tolerationKeys"></a>

```typescript
public readonly tolerationKeys: string[];
```

- *Type:* string[]

---

##### `version`<sup>Required</sup> <a name="version" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

---

##### `watchAllNamespaces`<sup>Required</sup> <a name="watchAllNamespaces" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.watchAllNamespaces"></a>

```typescript
public readonly watchAllNamespaces: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGit.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### BootstrapGitConfig <a name="BootstrapGitConfig" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig"></a>

#### Initializer <a name="Initializer" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.Initializer"></a>

```typescript
import { bootstrapGit } from 'rhizo-co-terraform-provider-fluxcd-flux'

const bootstrapGitConfig: bootstrapGit.BootstrapGitConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.connection">connection</a></code> | <code>cdktf.SSHProvisionerConnection \| cdktf.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.count">count</a></code> | <code>number \| cdktf.TerraformCount</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.dependsOn">dependsOn</a></code> | <code>cdktf.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.forEach">forEach</a></code> | <code>cdktf.ITerraformIterator</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.lifecycle">lifecycle</a></code> | <code>cdktf.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.provider">provider</a></code> | <code>cdktf.TerraformProvider</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.provisioners">provisioners</a></code> | <code>cdktf.FileProvisioner \| cdktf.LocalExecProvisioner \| cdktf.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.clusterDomain">clusterDomain</a></code> | <code>string</code> | The internal cluster domain. Defaults to `cluster.local`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.components">components</a></code> | <code>string[]</code> | Toolkit components to include in the install manifests. Defaults to `[source-controller kustomize-controller helm-controller notification-controller]`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.componentsExtra">componentsExtra</a></code> | <code>string[]</code> | List of extra components to include in the install manifests. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.deleteGitManifests">deleteGitManifests</a></code> | <code>boolean \| cdktf.IResolvable</code> | Delete manifests from git repository. Defaults to `true`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.disableSecretCreation">disableSecretCreation</a></code> | <code>boolean \| cdktf.IResolvable</code> | Use the existing secret for flux controller and don't create one from bootstrap. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.embeddedManifests">embeddedManifests</a></code> | <code>boolean \| cdktf.IResolvable</code> | When enabled, the Flux manifests will be extracted from the provider binary instead of being downloaded from GitHub.com. Defaults to `false`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.imagePullSecret">imagePullSecret</a></code> | <code>string</code> | Kubernetes secret name used for pulling the toolkit images from a private registry. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.interval">interval</a></code> | <code>string</code> | Interval at which to reconcile from bootstrap repository. Defaults to `1m0s`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.keepNamespace">keepNamespace</a></code> | <code>boolean \| cdktf.IResolvable</code> | Keep the namespace after uninstalling Flux components. Defaults to `false`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.kustomizationOverride">kustomizationOverride</a></code> | <code>string</code> | Kustomization to override configuration set by default. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.logLevel">logLevel</a></code> | <code>string</code> | Log level for toolkit components. Defaults to `info`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.manifestsPath">manifestsPath</a></code> | <code>string</code> | The install manifests are built from a GitHub release or kustomize overlay if using a local path. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.namespace">namespace</a></code> | <code>string</code> | The namespace scope for install manifests. Defaults to `flux-system`. It will be created if it does not exist. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.networkPolicy">networkPolicy</a></code> | <code>boolean \| cdktf.IResolvable</code> | Deny ingress access to the toolkit controllers from other namespaces using network policies. Defaults to `true`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.path">path</a></code> | <code>string</code> | Path relative to the repository root, when specified the cluster sync will be scoped to this path (immutable). |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.recurseSubmodules">recurseSubmodules</a></code> | <code>boolean \| cdktf.IResolvable</code> | Configures the GitRepository source to initialize and include Git submodules in the artifact it produces. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.registry">registry</a></code> | <code>string</code> | Container registry where the toolkit images are published. Defaults to `ghcr.io/fluxcd`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.registryCredentials">registryCredentials</a></code> | <code>string</code> | Container registry credentials in the format 'user:password'. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.secretName">secretName</a></code> | <code>string</code> | Name of the secret the sync credentials can be found in or stored to. Defaults to `flux-system`. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.timeouts">timeouts</a></code> | <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts">BootstrapGitTimeouts</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#timeouts BootstrapGit#timeouts}. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.tolerationKeys">tolerationKeys</a></code> | <code>string[]</code> | List of toleration keys used to schedule the components pods onto nodes with matching taints. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.version">version</a></code> | <code>string</code> | Flux version. Defaults to `v2.6.4`. Has no effect when `embedded_manifests` is enabled. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.watchAllNamespaces">watchAllNamespaces</a></code> | <code>boolean \| cdktf.IResolvable</code> | If true watch for custom resources in all namespaces. Defaults to `true`. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktf.SSHProvisionerConnection | cdktf.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktf.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktf.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktf.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktf.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktf.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.provisioners"></a>

```typescript
public readonly provisioners: FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner[];
```

- *Type:* cdktf.FileProvisioner | cdktf.LocalExecProvisioner | cdktf.RemoteExecProvisioner[]

---

##### `clusterDomain`<sup>Optional</sup> <a name="clusterDomain" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.clusterDomain"></a>

```typescript
public readonly clusterDomain: string;
```

- *Type:* string

The internal cluster domain. Defaults to `cluster.local`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#cluster_domain BootstrapGit#cluster_domain}

---

##### `components`<sup>Optional</sup> <a name="components" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.components"></a>

```typescript
public readonly components: string[];
```

- *Type:* string[]

Toolkit components to include in the install manifests. Defaults to `[source-controller kustomize-controller helm-controller notification-controller]`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#components BootstrapGit#components}

---

##### `componentsExtra`<sup>Optional</sup> <a name="componentsExtra" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.componentsExtra"></a>

```typescript
public readonly componentsExtra: string[];
```

- *Type:* string[]

List of extra components to include in the install manifests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#components_extra BootstrapGit#components_extra}

---

##### `deleteGitManifests`<sup>Optional</sup> <a name="deleteGitManifests" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.deleteGitManifests"></a>

```typescript
public readonly deleteGitManifests: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

Delete manifests from git repository. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#delete_git_manifests BootstrapGit#delete_git_manifests}

---

##### `disableSecretCreation`<sup>Optional</sup> <a name="disableSecretCreation" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.disableSecretCreation"></a>

```typescript
public readonly disableSecretCreation: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

Use the existing secret for flux controller and don't create one from bootstrap.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#disable_secret_creation BootstrapGit#disable_secret_creation}

---

##### `embeddedManifests`<sup>Optional</sup> <a name="embeddedManifests" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.embeddedManifests"></a>

```typescript
public readonly embeddedManifests: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

When enabled, the Flux manifests will be extracted from the provider binary instead of being downloaded from GitHub.com. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#embedded_manifests BootstrapGit#embedded_manifests}

---

##### `imagePullSecret`<sup>Optional</sup> <a name="imagePullSecret" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.imagePullSecret"></a>

```typescript
public readonly imagePullSecret: string;
```

- *Type:* string

Kubernetes secret name used for pulling the toolkit images from a private registry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#image_pull_secret BootstrapGit#image_pull_secret}

---

##### `interval`<sup>Optional</sup> <a name="interval" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.interval"></a>

```typescript
public readonly interval: string;
```

- *Type:* string

Interval at which to reconcile from bootstrap repository. Defaults to `1m0s`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#interval BootstrapGit#interval}

---

##### `keepNamespace`<sup>Optional</sup> <a name="keepNamespace" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.keepNamespace"></a>

```typescript
public readonly keepNamespace: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

Keep the namespace after uninstalling Flux components. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#keep_namespace BootstrapGit#keep_namespace}

---

##### `kustomizationOverride`<sup>Optional</sup> <a name="kustomizationOverride" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.kustomizationOverride"></a>

```typescript
public readonly kustomizationOverride: string;
```

- *Type:* string

Kustomization to override configuration set by default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#kustomization_override BootstrapGit#kustomization_override}

---

##### `logLevel`<sup>Optional</sup> <a name="logLevel" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.logLevel"></a>

```typescript
public readonly logLevel: string;
```

- *Type:* string

Log level for toolkit components. Defaults to `info`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#log_level BootstrapGit#log_level}

---

##### `manifestsPath`<sup>Optional</sup> <a name="manifestsPath" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.manifestsPath"></a>

```typescript
public readonly manifestsPath: string;
```

- *Type:* string

The install manifests are built from a GitHub release or kustomize overlay if using a local path.

Defaults to `https://github.com/fluxcd/flux2/releases`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#manifests_path BootstrapGit#manifests_path}

---

##### `namespace`<sup>Optional</sup> <a name="namespace" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.namespace"></a>

```typescript
public readonly namespace: string;
```

- *Type:* string

The namespace scope for install manifests. Defaults to `flux-system`. It will be created if it does not exist.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#namespace BootstrapGit#namespace}

---

##### `networkPolicy`<sup>Optional</sup> <a name="networkPolicy" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.networkPolicy"></a>

```typescript
public readonly networkPolicy: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

Deny ingress access to the toolkit controllers from other namespaces using network policies. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#network_policy BootstrapGit#network_policy}

---

##### `path`<sup>Optional</sup> <a name="path" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

Path relative to the repository root, when specified the cluster sync will be scoped to this path (immutable).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#path BootstrapGit#path}

---

##### `recurseSubmodules`<sup>Optional</sup> <a name="recurseSubmodules" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.recurseSubmodules"></a>

```typescript
public readonly recurseSubmodules: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

Configures the GitRepository source to initialize and include Git submodules in the artifact it produces.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#recurse_submodules BootstrapGit#recurse_submodules}

---

##### `registry`<sup>Optional</sup> <a name="registry" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.registry"></a>

```typescript
public readonly registry: string;
```

- *Type:* string

Container registry where the toolkit images are published. Defaults to `ghcr.io/fluxcd`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#registry BootstrapGit#registry}

---

##### `registryCredentials`<sup>Optional</sup> <a name="registryCredentials" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.registryCredentials"></a>

```typescript
public readonly registryCredentials: string;
```

- *Type:* string

Container registry credentials in the format 'user:password'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#registry_credentials BootstrapGit#registry_credentials}

---

##### `secretName`<sup>Optional</sup> <a name="secretName" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.secretName"></a>

```typescript
public readonly secretName: string;
```

- *Type:* string

Name of the secret the sync credentials can be found in or stored to. Defaults to `flux-system`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#secret_name BootstrapGit#secret_name}

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.timeouts"></a>

```typescript
public readonly timeouts: BootstrapGitTimeouts;
```

- *Type:* <a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts">BootstrapGitTimeouts</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#timeouts BootstrapGit#timeouts}.

---

##### `tolerationKeys`<sup>Optional</sup> <a name="tolerationKeys" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.tolerationKeys"></a>

```typescript
public readonly tolerationKeys: string[];
```

- *Type:* string[]

List of toleration keys used to schedule the components pods onto nodes with matching taints.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#toleration_keys BootstrapGit#toleration_keys}

---

##### `version`<sup>Optional</sup> <a name="version" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

Flux version. Defaults to `v2.6.4`. Has no effect when `embedded_manifests` is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#version BootstrapGit#version}

---

##### `watchAllNamespaces`<sup>Optional</sup> <a name="watchAllNamespaces" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitConfig.property.watchAllNamespaces"></a>

```typescript
public readonly watchAllNamespaces: boolean | IResolvable;
```

- *Type:* boolean | cdktf.IResolvable

If true watch for custom resources in all namespaces. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#watch_all_namespaces BootstrapGit#watch_all_namespaces}

---

### BootstrapGitTimeouts <a name="BootstrapGitTimeouts" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts"></a>

#### Initializer <a name="Initializer" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.Initializer"></a>

```typescript
import { bootstrapGit } from 'rhizo-co-terraform-provider-fluxcd-flux'

const bootstrapGitTimeouts: bootstrapGit.BootstrapGitTimeouts = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.property.create">create</a></code> | <code>string</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.property.delete">delete</a></code> | <code>string</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.property.read">read</a></code> | <code>string</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Read operations occur during any refresh or planning operation when refresh is enabled. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.property.update">update</a></code> | <code>string</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). |

---

##### `create`<sup>Optional</sup> <a name="create" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.property.create"></a>

```typescript
public readonly create: string;
```

- *Type:* string

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#create BootstrapGit#create}

---

##### `delete`<sup>Optional</sup> <a name="delete" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.property.delete"></a>

```typescript
public readonly delete: string;
```

- *Type:* string

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#delete BootstrapGit#delete}

---

##### `read`<sup>Optional</sup> <a name="read" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.property.read"></a>

```typescript
public readonly read: string;
```

- *Type:* string

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Read operations occur during any refresh or planning operation when refresh is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#read BootstrapGit#read}

---

##### `update`<sup>Optional</sup> <a name="update" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts.property.update"></a>

```typescript
public readonly update: string;
```

- *Type:* string

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/fluxcd/flux/1.6.4/docs/resources/bootstrap_git#update BootstrapGit#update}

---

## Classes <a name="Classes" id="Classes"></a>

### BootstrapGitTimeoutsOutputReference <a name="BootstrapGitTimeoutsOutputReference" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference"></a>

#### Initializers <a name="Initializers" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.Initializer"></a>

```typescript
import { bootstrapGit } from 'rhizo-co-terraform-provider-fluxcd-flux'

new bootstrapGit.BootstrapGitTimeoutsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktf.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktf.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resetCreate">resetCreate</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resetDelete">resetDelete</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resetRead">resetRead</a></code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resetUpdate">resetUpdate</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktf.IResolveContext

---

##### `toString` <a name="toString" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCreate` <a name="resetCreate" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resetCreate"></a>

```typescript
public resetCreate(): void
```

##### `resetDelete` <a name="resetDelete" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resetDelete"></a>

```typescript
public resetDelete(): void
```

##### `resetRead` <a name="resetRead" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resetRead"></a>

```typescript
public resetRead(): void
```

##### `resetUpdate` <a name="resetUpdate" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.resetUpdate"></a>

```typescript
public resetUpdate(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.createInput">createInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.deleteInput">deleteInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.readInput">readInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.updateInput">updateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.create">create</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.delete">delete</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.read">read</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.update">update</a></code> | <code>string</code> | *No description.* |
| <code><a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktf.IResolvable \| <a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts">BootstrapGitTimeouts</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `createInput`<sup>Optional</sup> <a name="createInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.createInput"></a>

```typescript
public readonly createInput: string;
```

- *Type:* string

---

##### `deleteInput`<sup>Optional</sup> <a name="deleteInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.deleteInput"></a>

```typescript
public readonly deleteInput: string;
```

- *Type:* string

---

##### `readInput`<sup>Optional</sup> <a name="readInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.readInput"></a>

```typescript
public readonly readInput: string;
```

- *Type:* string

---

##### `updateInput`<sup>Optional</sup> <a name="updateInput" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.updateInput"></a>

```typescript
public readonly updateInput: string;
```

- *Type:* string

---

##### `create`<sup>Required</sup> <a name="create" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.create"></a>

```typescript
public readonly create: string;
```

- *Type:* string

---

##### `delete`<sup>Required</sup> <a name="delete" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.delete"></a>

```typescript
public readonly delete: string;
```

- *Type:* string

---

##### `read`<sup>Required</sup> <a name="read" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.read"></a>

```typescript
public readonly read: string;
```

- *Type:* string

---

##### `update`<sup>Required</sup> <a name="update" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.update"></a>

```typescript
public readonly update: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeoutsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | BootstrapGitTimeouts;
```

- *Type:* cdktf.IResolvable | <a href="#rhizo-co-terraform-provider-fluxcd-flux.bootstrapGit.BootstrapGitTimeouts">BootstrapGitTimeouts</a>

---



