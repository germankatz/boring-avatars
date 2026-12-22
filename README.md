# Boring avatars

Boring avatars is an open source React library and a subscription-based service that generates unique SVG-based user profile avatars from usernames, emails or any random strings.

<a href="https://www.npmjs.com/package/boring-avatars">

![hi](https://badgen.net/npm/v/boring-avatars)

</a>

## About this fork

This is a fork of [boringdesigners/boring-avatars](https://github.com/boringdesigners/boring-avatars) where every variant moves on hover, an idea borrowed from [facehash](https://facehash.dev). At rest the avatars look the same as the original ones, so the same name keeps the same avatar.

## Install

```
npm install boring-avatars
```

## Usage

```jsx
import Avatar from 'boring-avatars';

<Avatar name="Maria Mitchell" />;
```

### Props

| Prop    | Type                                                         | Default                                                   |
|---------|--------------------------------------------------------------|-----------------------------------------------------------|
| size    | number or string                                             | `40px`                                                    |
| square  | boolean                                                      | `false`                                                   |
| title   | boolean                                                      | `false`                                                   |
| name    | string                                                       | `Clara Barton`                                            |
| variant | oneOf: `marble`, `beam`, `pixel`,`sunset`, `ring`, `bauhaus` | `marble`                                                  |
| interactive | boolean                                                  | `true`                                                    |
| colors  | array                                                        | `['#92A1C6', '#146A7C', '#F0AB3D', '#C271B4', '#C20D90']` |


#### Name
The `name` prop is used to generate the avatar. It can be the username, email or any random string.

```jsx
<Avatar name="Maria Mitchell"/>
```

#### Variant
The `variant` prop is used to change the theme of the avatar. The available variants are: `marble`, `beam`, `pixel`, `sunset`, `ring` and `bauhaus`.

```jsx
<Avatar name="Alice Paul" variant="beam"/>
```

#### Size
The `size` prop is used to change the size of the avatar.

```jsx
<Avatar name="Ada Lovelace" size={88}/>
```

#### Colors
The `colors` prop is used to change the color palette of the avatar.

```jsx
<Avatar name="Grace Hopper" colors={["#fb6900", "#f63700", "#004853", "#007e80", "#00b9bd"]}/>
```

#### Square
The `square` prop is used to make the avatar square.

```jsx
<Avatar name="Helen Keller" square/>
```

#### Interactive
Avatars move when you point at them. Use the `interactive` prop to turn it off and render the plain static SVG.

```jsx
<Avatar name="Mary Jackson" variant="beam" interactive={false}/>
```

| Variant | On hover |
|---------|----------|
| `beam` | The head straightens up and the face follows the pointer |
| `marble` | The two stains swirl in opposite directions |
| `bauhaus` | The block tilts, the circle slides to the centre and the line spins |
| `ring` | Each ring turns on its own, like a dial |
| `sunset` | The horizon rises or falls |
| `pixel` | The rows slide sideways, one after the other |

Only the avatar under the pointer moves, the rest stay still. Except for `beam`, the direction of the movement also comes from the name. Motion stays off on touch screens and respects `prefers-reduced-motion`.

## API service

If you need to generate avatars on a large scale or if you just want to avoid using the React library, we offer a subscription plan for our API service.


 [Gumroad subscription](https://boringdesigners.gumroad.com/l/boring-avatars-service).

## Sponsors

[![TestMu AI](assets/testmu-ai-logo.png)](https://www.testmuai.com)

Boring avatars is generously sponsored by [TestMu AI](https://www.testmuai.com).

TestMu AI (formerly LambdaTest) is the world's first full-stack agentic AI quality engineering platform. Autonomous AI agents plan, author, execute, analyze, and optimize tests with humans in the loop, across 3,000+ browser/OS combinations and 10,000+ real devices. Trusted by 18,000+ enterprises including Microsoft, OpenAI, NVIDIA, and Vimeo.

Explore the platform: https://www.testmuai.com
