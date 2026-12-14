import {
    areShadowsEnabled,
    setLightPosition,
    setShadowsEnabled
} from './shadows.js';

export function createUI(objects, environment) {
    const panel = document.createElement('div');
    panel.id = 'controls-panel';
    panel.innerHTML = `
        <label>
            <input id="shadows-toggle" type="checkbox" checked>
            Shadows
        </label>
        <label>
            <input id="environment-toggle" type="checkbox" checked>
            Environment reflections
        </label>
        <label>
            Light X
            <input id="light-x" type="range" min="-15" max="15" step="0.5" value="-5">
        </label>
        <label>
            Light Y
            <input id="light-y" type="range" min="2" max="20" step="0.5" value="10">
        </label>
        <label>
            Light Z
            <input id="light-z" type="range" min="-15" max="15" step="0.5" value="5">
        </label>
    `;
    document.body.appendChild(panel);

    const shadowToggle = panel.querySelector('#shadows-toggle');
    const environmentToggle = panel.querySelector('#environment-toggle');
    const xInput = panel.querySelector('#light-x');
    const yInput = panel.querySelector('#light-y');
    const zInput = panel.querySelector('#light-z');

    shadowToggle.addEventListener('change', () => {
        setShadowsEnabled(shadowToggle.checked);
    });

    environmentToggle.addEventListener('change', () => {
        environment?.setEnvironmentEnabled(environmentToggle.checked);
    });

    const updateLightPosition = () => {
        setLightPosition(
            Number(xInput.value),
            Number(yInput.value),
            Number(zInput.value)
        );
    };

    xInput.addEventListener('input', updateLightPosition);
    yInput.addEventListener('input', updateLightPosition);
    zInput.addEventListener('input', updateLightPosition);

    shadowToggle.checked = areShadowsEnabled();
    return panel;
}