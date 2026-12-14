# GROUP 13 – COMPUTER GRAPHICS PRACTICAL

## Interactive 3D Shadows and Environment Mapping Laboratory

**Project Topic:** Shadows and Environment Mapping  
**Course:** Computer Graphics  
**Academic Level:** Third Year  
**Group:** 13  
**Technology:** JavaScript, Three.js, HTML5, CSS3 and Vite  
**Repository:** https://github.com/Alvin-Kimani7391/group-13-Computer-Graphics

---

# 1. PROJECT OVERVIEW

This project involves developing an interactive 3D graphics application demonstrating shadow generation, shadow mapping, lighting, reflective surfaces and environment mapping.

The application will contain a 3D environment with different geometric objects, a ground plane, a directional light source, a perspective camera and a reflective object.

Users will be able to interact with the scene, observe shadows, change lighting conditions, move the camera and examine how environment mapping creates the appearance of reflections.

The project combines theoretical computer graphics concepts with practical implementation using Three.js.

## Main Objectives

1. Create a complete interactive 3D environment.
2. Implement real-time shadow mapping.
3. Demonstrate how objects cast and receive shadows.
4. Implement lighting and illumination.
5. Demonstrate environment mapping using a reflective surface.
6. Allow users to interact with the scene.
7. Explain the mathematical principles behind shadow generation and environment mapping.
8. Test and document the complete application.

---

# 2. TECHNOLOGY STACK

All members MUST use the following technologies.

| Component | Required Technology |
|---|---|
| Programming language | JavaScript |
| Graphics library | Three.js |
| Development server | Vite |
| Markup | HTML5 |
| Styling | CSS3 |
| Module system | JavaScript ES Modules |
| Package manager | npm |
| Version control | Git and GitHub |
| Rendering | WebGL through Three.js |

### Mandatory Technical Rules

- Use JavaScript ES Modules.
- Use Three.js for all 3D graphics.
- Use Vite as the development server.
- Use HTML and CSS for the interface.
- Do not introduce React, Angular, Vue or TypeScript.
- Do not introduce another 3D graphics library.
- Do not create separate applications for individual members.
- All contributions must integrate into the same application.
- Preserve the shared module names and function signatures defined in this document.

---

# 3. FIXED PROJECT STRUCTURE

All members MUST use this project structure.

```text
group-13-Computer-Graphics/
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
│
├── src/
│   ├── main.js
│   ├── scene.js
│   ├── geometry.js
│   ├── camera.js
│   ├── lighting.js
│   ├── shadows.js
│   ├── environment.js
│   ├── controls.js
│   └── ui.js
│
├── css/
│   └── style.css
│
├── assets/
│   ├── environment-maps/
│   └── textures/
│
├── docs/
│   ├── shadow-theory.md
│   ├── environment-mapping.md
│   ├── graphics-mathematics.md
│   ├── technical-report.md
│   ├── testing.md
│   └── references.md
│
└── presentation/
    └── slides/
```

### File Responsibilities

| File | Responsibility |
|---|---|
| `main.js` | Application initialization and module integration |
| `scene.js` | Creates the Three.js scene |
| `geometry.js` | Creates the floor, cube and spheres |
| `camera.js` | Creates and configures the perspective camera |
| `lighting.js` | Creates ambient and directional lighting |
| `shadows.js` | Implements shadow mapping |
| `environment.js` | Implements environment mapping and reflections |
| `controls.js` | Implements camera interaction |
| `ui.js` | Implements application interface and controls |
| `style.css` | Application styling |
| `index.html` | Main HTML entry point |

Do not rename these files or create alternative versions of the same modules.

Additional helper files may be created inside `src/` or `docs/` when necessary, without changing the required architecture.

---

# 4. FIXED 3D SCENE DESIGN

The entire application MUST use the following scene design.

### Coordinate System

| Property | Standard |
|---|---|
| X-axis | Horizontal |
| Y-axis | Vertical |
| Z-axis | Depth |
| Up direction | Positive Y |
| World units | Three.js world units |

### Scene Objects

| Object | Dimensions | Position | Purpose |
|---|---|---|---|
| Floor | 30 × 30 | (0, 0, 0) | Receives shadows |
| Cube | 2 × 2 × 2 | (-3, 1, 0) | Shadow caster |
| Normal sphere | Radius 1 | (0, 1, 0) | Shadow caster and receiver |
| Reflective sphere | Radius 1 | (3, 1, 0) | Environment mapping |
| Directional light | — | (-5, 10, 5) | Main light and shadow source |
| Camera | Perspective | (9, 7, 12) | Views the scene |

### Camera Configuration

- Camera type: PerspectiveCamera.
- Field of view: 60 degrees.
- Near clipping plane: 0.1.
- Far clipping plane: 1000.
- Camera look-at target: (0, 1, 0).

### Scene Appearance

- Background: Dark blue-grey (`#172033`).
- Floor: Grey.
- Cube: Blue (`#1565c0`).
- Normal sphere: Red (`#e53935`).
- Reflective sphere: Metallic material.
- Lighting: Ambient/hemisphere illumination and directional lighting.

### Object Requirements

1. The floor must receive shadows.
2. The cube must cast and receive shadows.
3. The normal sphere must cast and receive shadows.
4. The reflective sphere must cast and receive shadows.
5. The reflective sphere must display an actual environment map.
6. All objects must remain accessible through the geometry module.

Object dimensions, names and positions must not be changed by individual members.

---

# 5. MANDATORY MODULE INTERFACES

The following exported functions are compulsory.

| File | Required exported function |
|---|---|
| `scene.js` | `createScene()` |
| `geometry.js` | `createGeometry(scene)` |
| `camera.js` | `createCamera()` |
| `lighting.js` | `createLighting(scene)` |
| `shadows.js` | `enableShadows(renderer, objects)` |
| `environment.js` | `createEnvironment(renderer, scene, objects)` |

These function names and parameters MUST remain unchanged.

Members may add additional helper functions but must preserve the required interfaces.

## 5.1 Geometry Module

File: `src/geometry.js`

Member 2 is responsible for creating all geometric objects.

Required exported function:

```javascript
export function createGeometry(scene) {
    // Create floor, cube and spheres.
    // Add objects to the scene.

    return {
        floor,
        cube,
        sphere,
        reflectiveSphere
    };
}
```

The returned object names must remain exactly:

- `floor`
- `cube`
- `sphere`
- `reflectiveSphere`

Other modules must use these objects rather than recreating them.

## 5.2 Scene Module

File: `src/scene.js`

Required exported function:

```javascript
export function createScene() {
    // Configure and return the Three.js scene.
    return scene;
}
```

## 5.3 Lighting Module

File: `src/lighting.js`

Required exported function:

```javascript
export function createLighting(scene) {
    // Create ambient or hemisphere lighting.
    // Create the directional light.
    // Add lights to the scene.

    return {
        ambientLight,
        directionalLight
    };
}
```

The directional light must be accessible to the main application and shadow module.

## 5.4 Shadow Module

File: `src/shadows.js`

Required exported function:

```javascript
export function enableShadows(renderer, objects) {
    // Configure the renderer shadow map.
    // Configure shadow casting and receiving.
}
```

Member 3 must use the existing geometry objects.

## 5.5 Environment Mapping Module

File: `src/environment.js`

Required exported function:

```javascript
export function createEnvironment(renderer, scene, objects) {
    // Load or generate an environment map.
    // Apply the environment to the reflective sphere.
}
```

The reflective sphere must display an actual environment map, not merely a white or metallic material.

## 5.6 Camera Module

File: `src/camera.js`

Required exported function:

```javascript
export function createCamera() {
    // Create and configure the perspective camera.
    return camera;
}
```

---

# 6. GROUP MEMBER RESPONSIBILITIES

Each member has a fixed responsibility and required deliverables.

## MEMBER 1 – SHADOW MAPPING THEORY

**Responsibility:** Research and explain the theoretical principles of shadow mapping.

Required deliverables:

1. Explain shadow mapping.
2. Explain how the light's depth map is generated.
3. Explain how fragment depth is compared against stored light depth.
4. Explain shadow acne.
5. Explain shadow bias.
6. Explain hard and soft shadows.
7. Explain the limitations of shadow mapping.
8. Provide mathematical formulas and diagrams.
9. Provide credible academic and technical references.

Required file:

`docs/shadow-theory.md`

Required mathematical concept:

Let:

- D_light(x, y) represent the closest depth recorded from the light.
- D_fragment represent the fragment depth from the light.
- bias represent a small depth adjustment.

A fragment is considered shadowed when:

D_fragment > D_light(x, y) + bias

Member 1 is responsible for theory and documentation, not implementation of the shadow engine.

## MEMBER 2 – 3D ENVIRONMENT AND GEOMETRY

**Responsibility:** Build the foundational 3D environment.

Required files:

- `src/scene.js`
- `src/geometry.js`

Required deliverables:

1. Create the Three.js scene.
2. Create the 30 × 30 floor.
3. Create the blue cube.
4. Create the red sphere.
5. Create the reflective sphere.
6. Apply the specified materials and colours.
7. Set the exact object dimensions and positions.
8. Configure shadow casting and receiving properties.
9. Export the required functions.
10. Return all geometry objects for other modules.

The geometry module must return the four named objects specified in Section 5.

## MEMBER 3 – SHADOW MAPPING IMPLEMENTATION

**Responsibility:** Implement real-time shadow generation.

Required file:

`src/shadows.js`

Required deliverables:

1. Enable renderer shadow mapping.
2. Use Three.js shadow mapping.
3. Use `THREE.PCFSoftShadowMap` where supported by the installed Three.js version.
4. Configure the directional light as the shadow source.
5. Configure shadow camera boundaries.
6. Set shadow map resolution to 2048 × 2048.
7. Configure the floor to receive shadows.
8. Configure the cube and spheres to cast shadows.
9. Allow shadows to be switched on and off.
10. Test shadows under different light positions.

Member 3 must use the geometry objects supplied by Member 2. Do not create duplicate objects.

## MEMBER 4 – LIGHTING AND ILLUMINATION

**Responsibility:** Implement and explain lighting.

Required file:

`src/lighting.js`

Required deliverables:

1. Implement ambient or hemisphere lighting.
2. Implement the directional light.
3. Set the directional light's initial position to (-5, 10, 5).
4. Configure light intensity and colour.
5. Provide a way to change the directional light position.
6. Integrate the directional light with the shadow module.
7. Explain how light direction affects shadows.
8. Explain the role of ambient and directional lighting.

The lighting module must return the ambient and directional light objects.

## MEMBER 5 – ENVIRONMENT MAPPING AND REFLECTIONS

**Responsibility:** Implement reflective surfaces using environment mapping.

Required file:

`src/environment.js`

Required deliverables:

1. Explain environment mapping.
2. Implement cube mapping or another suitable environment map.
3. Load or generate the environment map.
4. Apply the environment map to the reflective sphere.
5. Configure reflection intensity and material properties.
6. Explain reflection direction and environment sampling.
7. Demonstrate how the reflective sphere responds to the surrounding environment.
8. Explain the limitations of environment mapping.

The reflective sphere must use a real environment map.

A white metallic material alone does not count as environment mapping.

Required documentation:

`docs/environment-mapping.md`

## MEMBER 6 – CAMERA AND SCENE INTERACTION

**Responsibility:** Implement camera configuration and user interaction.

Required files:

- `src/camera.js`
- `src/controls.js`

Required deliverables:

1. Implement the perspective camera.
2. Use the specified initial camera position.
3. Implement OrbitControls.
4. Allow users to rotate around the scene.
5. Allow users to zoom in and out.
6. Allow users to pan the scene.
7. Configure minimum and maximum zoom distances.
8. Ensure the camera works with the complete scene.
9. Test camera interaction on different screen sizes.

The initial camera configuration must remain consistent with Section 4.

## MEMBER 7 – USER INTERFACE

**Responsibility:** Develop the user interface and interactive controls.

Required files:

- `src/ui.js`
- `css/style.css`
- `index.html`

Required deliverables:

1. Create a clean project interface.
2. Display the project title and group identification.
3. Add a shadow on/off control.
4. Add controls for changing light position.
5. Add environment/reflection controls where supported.
6. Add reset camera functionality.
7. Display relevant scene information.
8. Ensure the interface works on desktop and smaller screens.
9. Integrate controls with the corresponding modules.

The interface must control the actual scene. Decorative buttons that do nothing are not acceptable.

## MEMBER 8 – GRAPHICS MATHEMATICS AND LIMITATIONS

**Responsibility:** Research and explain the mathematical concepts behind the implementation.

Required file:

`docs/graphics-mathematics.md`

Required deliverables:

1. Explain coordinate systems and transformations.
2. Explain model, view and projection transformations.
3. Explain perspective projection.
4. Explain depth testing.
5. Explain light-space transformations.
6. Explain shadow depth comparison.
7. Explain reflection vectors.
8. Explain environment map sampling.
9. Explain implementation limitations and trade-offs.
10. Provide relevant equations and diagrams.

## MEMBER 9 – TESTING AND QUALITY ASSURANCE

**Responsibility:** Test the complete application.

Required file:

`docs/testing.md`

Required deliverables:

1. Test application startup.
2. Test all geometric objects.
3. Test shadow generation.
4. Test shadow receiving.
5. Test lighting changes.
6. Test environment mapping.
7. Test camera controls.
8. Test user interface controls.
9. Test different browser window sizes.
10. Record errors, fixes and test results.
11. Capture screenshots of important test cases.

All major features must be tested together, not only as separate modules.

## MEMBER 10 – TECHNICAL REPORT AND PRESENTATION

**Responsibility:** Prepare the final project documentation and presentation.

Required files:

- `docs/technical-report.md`
- `docs/references.md`
- `presentation/slides/`

Required deliverables:

1. Prepare the complete technical report.
2. Explain the project objectives.
3. Explain the system architecture.
4. Explain the algorithms used.
5. Include mathematical explanations.
6. Include implementation screenshots.
7. Include testing results.
8. Discuss limitations and possible improvements.
9. Include references.
10. Prepare presentation slides.
11. Organize the live demonstration.
12. Ensure all ten members can explain their contributions.

The technical report should be approximately 5–8 pages, subject to the lecturer's final requirements.

---

# 7. APPLICATION INTEGRATION RULES

All modules must work together through `src/main.js`.

The main application is responsible for:

1. Creating the scene.
2. Creating geometry.
3. Creating the camera.
4. Creating the renderer.
5. Creating lighting.
6. Enabling shadows.
7. Applying environment mapping.
8. Initializing camera controls.
9. Initializing the user interface.
10. Running the animation loop.
11. Handling window resizing.

### Important Integration Rule

The lighting module returns the directional light. The main application must make that light available to the shadow module without changing the required function signatures.

For example:

```javascript
const objects = createGeometry(scene);

const lights = createLighting(scene);

enableShadows(renderer, {
    ...objects,
    directionalLight: lights.directionalLight
});
```

The shadow module must use `objects.directionalLight` as its light source.

Do not create another directional light inside the shadow module.

The environment module must use the existing `objects.reflectiveSphere`.

The camera module must return the camera used by the main application.

All modules must be imported and integrated through `main.js`.

---

# 8. INSTALLATION AND RUNNING THE PROJECT

## Requirements

Install the following:

- Node.js (a current supported LTS version).
- npm.
- Git.
- Visual Studio Code.
- A modern browser with WebGL support.

## Clone the Repository

Open PowerShell or the VS Code terminal.

```powershell
git clone https://github.com/Alvin-Kimani7391/group-13-Computer-Graphics.git
```

Enter the project directory:

```powershell
cd group-13-Computer-Graphics
```

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Vite will display a local address, normally:

```text
http://localhost:5173/
```

Open that address in your browser.

## Production Build

To test whether the application can be built:

```powershell
npm run build
```

A successful build should generate the `dist/` directory.

Do not commit `node_modules/` or `dist/` to GitHub.

---

# 9. GITHUB COLLABORATION RULES

The official repository is:

https://github.com/Alvin-Kimani7391/group-13-Computer-Graphics

The `main` branch is the shared integrated version of the project.

**No member is allowed to push directly to `main`.**

Each member must use their own feature branch.

### Required Branch Names

| Member | Branch |
|---|---|
| Member 1 | `feature/shadow-theory` |
| Member 2 | `feature/3d-environment-geometry` |
| Member 3 | `feature/shadow-mapping` |
| Member 4 | `feature/lighting` |
| Member 5 | `feature/environment-mapping` |
| Member 6 | `feature/camera-controls` |
| Member 7 | `feature/user-interface` |
| Member 8 | `feature/graphics-mathematics` |
| Member 9 | `feature/testing` |
| Member 10 | `feature/documentation-presentation` |

Member 2's initial geometry contribution has already been merged into `main`.

### Instructions for Members Who Have Not Cloned the Repository

```powershell
git clone https://github.com/Alvin-Kimani7391/group-13-Computer-Graphics.git
cd group-13-Computer-Graphics
npm install
```

Create your assigned branch:

```powershell
git switch -c feature/your-assigned-branch
```

Replace `feature/your-assigned-branch` with the exact branch assigned in the table above.

### Instructions for Members Who Already Cloned the Repository

First update the local `main` branch:

```powershell
git switch main
git pull origin main
```

Then create your assigned branch:

```powershell
git switch -c feature/your-assigned-branch
```

### Saving and Uploading Work

After completing your changes:

```powershell
git status
git add .
git commit -m "Describe your contribution"
git push -u origin HEAD
```

Then:

1. Open the GitHub repository.
2. Open Pull requests.
3. Click New pull request.
4. Set the base branch to `main`.
5. Select your feature branch as the compare branch.
6. Create the Pull Request.
7. Request review from the appointed project administrator.
8. Merge only after the contribution has been checked.

### GitHub Rules

- Never push directly to `main`.
- Never overwrite another member's work.
- Do not delete shared files without authorization.
- Do not change required function names.
- Do not change shared object positions or dimensions.
- Do not commit `node_modules/`.
- Do not commit `.env` files or credentials.
- Pull the latest `main` before beginning work.
- Use meaningful commit messages.
- Keep contributions limited to your assigned responsibility.
- Resolve merge conflicts carefully.
- Test the application before submitting a Pull Request.

---

# 10. TESTING REQUIREMENTS

The final application must pass the following tests.

| Test | Expected result |
|---|---|
| Application startup | Application loads without errors |
| Scene creation | Complete 3D scene is visible |
| Geometry | All four objects are correctly positioned |
| Floor | Floor is visible and receives shadows |
| Cube | Cube casts a visible shadow |
| Normal sphere | Sphere casts and receives shadows |
| Reflective sphere | Environment reflection is visible |
| Lighting | Directional light illuminates the scene |
| Light movement | Shadow direction changes when light moves |
| Shadow toggle | Shadows can be switched on and off |
| Camera rotation | User can rotate the scene |
| Camera zoom | User can zoom in and out |
| Camera pan | User can move the view |
| Interface | Controls perform their intended actions |
| Window resizing | Scene remains properly displayed |
| Production build | `npm run build` succeeds |

Member 9 must record the actual results and any issues discovered.

---

# 11. PROJECT DOCUMENTATION

The final documentation must explain:

1. Introduction and objectives.
2. Background of shadow mapping.
3. Environment mapping and reflection.
4. Mathematical foundations.
5. System architecture.
6. Implementation details.
7. Testing and results.
8. Limitations.
9. Conclusion.
10. References.

The report must contain relevant screenshots, diagrams, formulas and explanations.

All external sources must be referenced properly.

---

# 12. PRESENTATION AND DEMONSTRATION

The group must demonstrate the working application.

The presentation should cover:

1. Introduction to the project.
2. Explanation of the 3D scene.
3. Shadow mapping theory.
4. Live shadow demonstration.
5. Lighting and illumination.
6. Environment mapping and reflection.
7. Camera and user interaction.
8. Testing results.
9. Limitations and improvements.
10. Conclusion.

**Recommended presentation duration:** 12–15 minutes, followed by questions.

Every member must understand and explain their assigned contribution.

---

# 13. FINAL PROJECT ACCEPTANCE CRITERIA

The project will be considered complete when:

- The complete 3D environment is working.
- All geometric objects are visible.
- Real-time shadow mapping is implemented.
- Objects correctly cast and receive shadows.
- Lighting works correctly.
- The reflective sphere displays environment mapping.
- Camera interaction works.
- User interface controls work.
- All modules are integrated.
- The application builds successfully.
- Testing documentation is complete.
- Technical report is complete.
- Presentation slides are ready.
- All ten members can explain their contributions.

---

# 14. FINAL INSTRUCTIONS TO ALL MEMBERS

This repository contains one shared Computer Graphics application.

Each member has an assigned responsibility, required files and expected deliverables.

All members MUST follow the architecture, scene design, object positions, dimensions, function names and GitHub workflow defined in this README.

Do not introduce alternative technologies, create duplicate modules, change shared interfaces or modify another member's assigned work.

Complete your assigned work, test it, commit it to your feature branch and submit a Pull Request into `main`.

The objective is to produce one complete, integrated, working application demonstrating shadows and environment mapping.

**GROUP 13 – COMPUTER GRAPHICS**

**Project: Interactive 3D Shadows and Environment Mapping Laboratory**
