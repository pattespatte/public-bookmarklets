/*
 * Source: https://github.com/pattespatte/public-bookmarklets
 * Author: Patrik (pattespatte)
 * License: MIT
 */
// Description: The JAWS Helper Popover bookmarklet displays a quick reference guide for the JAWS screen reader in a native HTML popover. Creates a green "JAWS Helper" button in the bottom-right corner that opens a compact popover with essential JAWS shortcuts including reading, navigation, headings, landmarks, tables, lists, and links. Uses the native popover API for modern browser support. Close with X button, clicking outside, or pressing Escape. Useful for quick reference during testing without taking up full screen space. WCAG SC 2.1.1: Keyboard, WCAG SC 2.4.1: Bypass Blocks, WCAG SC 3.3.2: Labels or Instructions.
(function () {
	'use strict';

	// Remove any previous instance so the bookmarklet stays idempotent on re-run.
	if (window.__jawsPopoverCleanup) window.__jawsPopoverCleanup();

	// Green floating button (bottom-right) that opens the popover via the native API.
	const button = document.createElement('button');
	button.id = 'jaws-helper-popover-btn';
	button.type = 'button';
	button.textContent = 'JAWS Helper';
	button.setAttribute('popovertarget', 'jaws-helper-popover');
	button.style.cssText =
		'position:fixed;bottom:1em;right:1em;z-index:10001;border-radius:1.5em;border:none;background:#155b2a;color:#fff;padding:.7em 1.5em;box-shadow:0 2px 8px rgba(0,0,0,.2);font-family:inherit;font-size:1.1em;cursor:pointer;';

	// The popover panel.
	const popover = document.createElement('div');
	popover.id = 'jaws-helper-popover';
	popover.setAttribute('popover', '');
	popover.style.cssText =
		"border:1px solid #888;border-radius:.5rem;padding:1em;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,0.2);color:#333;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:.9em;line-height:1.2em;margin:0 auto;max-height:95vh;overflow-y:auto;width:43rem;z-index:10002;";
	popover.innerHTML = /* HTML */ `<style>
			#jaws-helper-popover table {
				border-collapse: collapse;
				width: 100%;
			}
			#jaws-helper-popover td,
			#jaws-helper-popover th {
				padding: 8px;
				border: 1px solid #ddd;
			}
			#jaws-helper-popover td:nth-child(2) {
				white-space: nowrap;
			}
			#jaws-helper-popover tr:nth-child(odd) {
				background: #eee;
			}
			#jaws-helper-popover tr:nth-child(even) {
				background: #fff;
			}
			#jaws-helper-popover a {
				text-decoration: underline;
			}
			#jaws-helper-close {
				float: right;
				font-size: 1.3em;
				padding: 0.2em 0.8em;
				margin: 0 auto auto;
				cursor: pointer;
			}
		</style>
		<div class="popover-container">
			<button
				aria-label="Close"
				id="jaws-helper-close"
				popovertarget="jaws-helper-popover"
				popovertargetaction="hide"
			>
				&times;
			</button>
			<h1>JAWS Guide</h1>
			<p>The default JAWS key is <strong>Insert</strong>.</p>
			<table>
				<tr>
					<th>Task</th>
					<th>Command</th>
				</tr>
				<tr>
					<td><strong>Stop reading</strong></td>
					<td>Control</td>
				</tr>
				<tr>
					<td>
						<strong>Start reading</strong> continuously from this
						point on
					</td>
					<td>Insert + ▼</td>
				</tr>
				<tr>
					<td><strong>Read next item</strong></td>
					<td>▼</td>
				</tr>
				<tr>
					<td>
						<strong>Read next focusable item</strong> (e.g. link,
						button)
					</td>
					<td>Tab</td>
				</tr>
				<tr>
					<td><strong>Activate link</strong></td>
					<td>Enter</td>
				</tr>
				<tr>
					<td><strong>Activate button</strong></td>
					<td>Enter or Space Bar</td>
				</tr>
				<tr>
					<td>Go to <strong>next heading</strong></td>
					<td>H</td>
				</tr>
				<tr>
					<td>Go to <strong>next heading of level [1-6]</strong></td>
					<td>1 - 6</td>
				</tr>
				<tr>
					<td>List <strong>all headings</strong></td>
					<td>Insert + F6</td>
				</tr>
				<tr>
					<td>Go to <strong>next landmark/region</strong></td>
					<td>R</td>
				</tr>
				<tr>
					<td>Go to the <strong>main content region</strong></td>
					<td>Q</td>
				</tr>
				<tr>
					<td>
						List
						<strong>all links, buttons, form fields, etc.</strong>
					</td>
					<td>Insert + F3</td>
				</tr>
				<tr>
					<td>Go to the <strong>next table</strong></td>
					<td>T</td>
				</tr>
				<tr>
					<td>Navigate <strong>table cells</strong></td>
					<td>Ctrl + Alt + ▶︎ or ▼ or ◀︎ or ▲</td>
				</tr>
				<tr>
					<td>Go to the <strong>next list</strong></td>
					<td>L</td>
				</tr>
				<tr>
					<td>Go to the <strong>next list item</strong></td>
					<td>I</td>
				</tr>
				<tr>
					<td>Go to the <strong>next graphic</strong></td>
					<td>G</td>
				</tr>
				<tr>
					<td>List <strong>all links</strong></td>
					<td>Insert + F7</td>
				</tr>
				<tr>
					<td>Go to <strong>next unvisited link</strong></td>
					<td>U</td>
				</tr>
				<tr>
					<td>Go to <strong>next visited link</strong></td>
					<td>V</td>
				</tr>
				<tr>
					<td><strong>Toggle Virtual PC Cursor</strong></td>
					<td>Insert + Z</td>
				</tr>
				<tr>
					<td>
						To
						<strong
							>previous heading, landmark, table, focusable item,
							etc.</strong
						>
					</td>
					<td>Shift + [H, R, T, Tab, etc.]</td>
				</tr>
			</table>
			<p>
				For more shortcuts, visit
				<a
					href="https://dequeuniversity.com/screenreaders/jaws-keyboard-shortcuts"
					target="_blank"
					rel="noopener noreferrer"
					>Deque University</a
				>.
			</p>
		</div>`;

	function cleanup() {
		button.remove();
		popover.remove();
		document.removeEventListener('keydown', onKeydown);
	}

	function onKeydown(event) {
		if (popover.matches(':popover-open') && event.key === 'Escape') {
			popover.hidePopover();
		}
	}

	document.body.appendChild(button);
	document.body.appendChild(popover);
	window.__jawsPopoverCleanup = cleanup;
	document.addEventListener('keydown', onKeydown);
	popover.addEventListener('close', cleanup);
})();
void 0;

console.log(`
Source: https://github.com/pattespatte/public-bookmarklets
Bookmarklet name: JAWS Helper Popover
`);
