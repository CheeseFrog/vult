(function (window, document) {
	"use strict";

	const STYLE_ID = "ios-select-dialog-styles";
	const TAP_MOVE_THRESHOLD = 10;
	const GHOST_CLICK_WINDOW_MS = 400;
	const REOPEN_COOLDOWN_MS = 300;

	const CSS = `
		.ios-select-dialog {
			--highlight: color-mix(in srgb, var(--primary-color) 18%, transparent);
			/*--bg-color: #f2f2f7;
			--surface-color: #ffffff;
			--surface-color-active: #e5e5ea;
			--text-color: #000000;
			--text-muted: #8e8e93;
			--primary-color: #007aff;
			--border-color: #94949880;
			--shadow: 0 4px 12px rgba(0,0,0,0.15), 0 1px 2px rgba(0,0,0,.22), 0 0 0 1px hsla(0,0%,100%,0.08) inset;
			--radius-sm: 8px;
			--radius-md: 12px;
			--radius-lg: 28px;
			--radius-full: 50%;*/
		}

		.ios-select-dialog {
			display: none;
			flex-direction: column;
			width: 400px;
			max-width: 90%;
			max-height: 80vh;
			padding: 0;
			border: 0;
			border-radius: var(--radius-md);
			background: var(--surface-color);
			color: var(--text-color);
			box-shadow: var(--shadow);
			font-family: var(--base-sans-serif);
			overflow: hidden;
		}

		.ios-select-dialog[open] {
			display: flex;
		}

		.ios-select-dialog::backdrop {
			background: rgba(0, 0, 0, 0.35);
			animation: ios-backdrop-in 160ms ease-out;
		}

		.ios-select-dialog__header {
			display: flex;
			align-items: center;
			justify-content: flex-end;
			min-height: 54px;
			padding: 12px 16px;
			border-bottom: 1px solid var(--border-color);
			gap: 12px;
			flex-shrink: 0;
		}

		.ios-select-dialog__search-wrapper {
			position: relative;
			display: flex;
			align-items: center;
			flex-grow: 1;
		}

		.ios-select-dialog--few-options
			.ios-select-dialog__search-wrapper {
			display: none;
		}

		.ios-select-dialog__search-input {
			width: 100%;
			height: 36px;
			padding: 0 32px 0 14px;
			border: 0;
			border-radius: var(--radius-lg);
			background: var(--surface-color-active);
			color: var(--text-color);
			font: inherit;
			font-size: 15px;
			outline: none;
		}

		.ios-select-dialog__search-input::placeholder {
			color: var(--text-muted);
		}

		.ios-select-dialog__clear-btn {
			position: absolute;
			right: 8px;
			display: none;
			align-items: center;
			justify-content: center;
			width: 20px;
			height: 20px;
			padding: 0;
			border: 0;
			border-radius: var(--radius-full);
			background: var(--surface-color);
			color: var(--text-muted);
			font: inherit;
			font-size: 14px;
			line-height: 1;
			cursor: pointer;
			animation: fadeIn var(--dur) var(--ease-out) forwards;
		}

		.ios-select-dialog__search-input:not(:placeholder-shown) + .ios-select-dialog__clear-btn {
			display: flex;
		}

		.ios-select-dialog__icon-btn {
			width: 36px;
			height: 36px;
			padding: 0;
			border: 0;
			border-radius: var(--radius-full);
			background: var(--surface-color-active);
			color: var(--primary-color);
			font: inherit;
			line-height: 36px;
			cursor: pointer;
			display: flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;
		}

		.ios-select-dialog__close {
			font-size: 22px;
		}

		.ios-select-dialog__options {
			flex-grow: 1;
			max-height: calc(80vh - 55px);
			overflow-y: auto;
			padding: 8px;
			-webkit-overflow-scrolling: touch;
			contain: content;
		}

		.ios-select-dialog__options:not(:has(.ios-select-dialog__option:not([hidden]))) {
			display: flex;
			align-items: center;
			justify-content: center;
			min-height: 120px;
		}

		.ios-select-dialog__options:not(:has(.ios-select-dialog__option:not([hidden])))::before {
			content: "No options available";
			display: block;
			padding: 12px;
			color: var(--text-muted);
			font-size: 14px;
			text-align: center;
			animation: fadeUp var(--dur) var(--ease-out) forwards;
		}

		.ios-select-dialog__options:not(:has(.ios-select-dialog__option:not([hidden]))) hr {
			display: none;
		}

		.ios-select-dialog__group {
			margin: 8px 0;
		}

		.ios-select-dialog__group + .ios-select-dialog__group {
			margin-top: 12px;
		}

		.ios-select-dialog__group-label {
			padding: 6px 8px;
			margin: 10px 0;
			color: var(--text-muted);
			font-size: 13px;
			font-weight: 600;
			letter-spacing: 0.02em;
			text-transform: uppercase;
			border-bottom: 1px solid var(--border-color);
		}

		.ios-select-dialog__group[aria-disabled="true"]
			.ios-select-dialog__group-label {
			color: var(--text-muted);
			opacity: 0.6;
		}

		.ios-select-dialog__option {
			display: flex;
			align-items: center;
			width: 100%;
			min-height: 48px;
			padding: 12px;
			border: 0;
			border-radius: var(--radius-sm);
			background: transparent;
			color: var(--text-color);
			font: inherit;
			font-size: 16px;
			text-align: left;
			cursor: pointer;
			-webkit-tap-highlight-color: transparent;
			transition: background var(--dur) var(--ease-out);
		}

		@media (hover: hover) {
			.ios-select-dialog__option:not(:disabled):hover {
				outline: none;
				background: var(--highlight);
			}
		}
		.ios-select-dialog__option:not(:disabled):focus-visible {
			outline: none;
			background: var(--highlight);
		}

		.ios-select-dialog__option:not(:disabled):active {
			background: color-mix(var(--surface-color), var(--primary-color) 30%);
		}

		.ios-select-dialog__option[aria-selected="true"] {
			color: var(--primary-color);
			font-weight: 600;
		}

		.ios-select-dialog__option:disabled {
			color: var(--text-muted);
			cursor: not-allowed;
		}

		.ios-select-dialog__separator {
			height: 1px;
			margin: 8px 12px;
			border: 0;
			background: var(--border-color);
		}

		.ios-select-dialog__group + .ios-select-dialog__separator {
			display: none;
		}

		.ios-select-dialog__option[hidden],
		.ios-select-dialog__group[hidden] {
			display: none !important;
		}

		@keyframes ios-dialog-in {
			from {
				opacity: 0;
				transform: translateY(16px) scale(0.98);
			}

			to {
				opacity: 1;
				transform: translateY(0) scale(1);
			}
		}

		@keyframes ios-backdrop-in {
			from {
				opacity: 0;
			}

			to {
				opacity: 1;
			}
		}

		@media (prefers-reduced-motion: reduce) {
			.ios-select-dialog,
			.ios-select-dialog::backdrop {
				animation: none;
			}
		}
	`;

	const IOSSelect = {
		dialog: null,
		activeSelect: null,
		openedByKeyboard: false,
		touch: null,
		ignoreClickUntil: 0,
		suppressOpenUntil: 0,

		init() {
			this.injectStyles();
			this.createDialog();

			// Ensure modal closes cleanly if host app navigates away
			window.addEventListener("popstate", () => {
				if (this.dialog && this.dialog.open) {
					this.close();
				}
			});

			document.addEventListener("touchstart", (event) => {
				if (this.dialog && this.dialog.open) {
					this.ignoreClickUntil = 0;
					return;
				}

				// Cancel pending tap on multi-touch gestures (pinch / two-finger scroll)
				if (event.touches.length !== 1) {
					this.touch = null;
					return;
				}

				const select = event.target.closest("select");
				if (!select || select.disabled) {
					this.touch = null;
					return;
				}

				const t = event.changedTouches[0];
				this.touch = {
					select,
					id: t.identifier,
					x: t.clientX,
					y: t.clientY,
					moved: false
				};
			}, { capture: true, passive: true });

			document.addEventListener("touchmove", (event) => {
				if (!this.touch || this.touch.moved) return;

				const t = Array.from(event.changedTouches).find(
					(item) => item.identifier === this.touch.id
				);
				if (!t) return;

				if (Math.hypot(t.clientX - this.touch.x, t.clientY - this.touch.y) > TAP_MOVE_THRESHOLD) {
					this.touch.moved = true;
				}
			}, { capture: true, passive: true });

			const cancelTouch = () => {
				this.touch = null;
			};
			document.addEventListener("touchcancel", cancelTouch, { capture: true, passive: true });
			window.addEventListener("scroll", cancelTouch, { capture: true, passive: true });

			document.addEventListener("touchend", (event) => {
				if (!this.touch) return;

				const t = Array.from(event.changedTouches).find(
					(item) => item.identifier === this.touch.id
				);
				if (!t) return;

				const { select, moved } = this.touch;
				this.touch = null;

				if (select.disabled || (this.dialog && this.dialog.open)) return;

				// Always block compatibility mouse events / native picker when a touch started on <select>
				event.preventDefault();
				event.stopImmediatePropagation();

				if (moved || Date.now() < this.suppressOpenUntil) return;

				// touchend event.target stays pinned to touchstart's target, so hit-test release point
				const endSelect = document.elementFromPoint(t.clientX, t.clientY)?.closest("select");
				if (endSelect !== select) return;

				// Guard against any synthetic click fired after touchend
				this.ignoreClickUntil = Date.now() + GHOST_CLICK_WINDOW_MS;
				this.open(select, false);
			}, { capture: true, passive: false });

			document.addEventListener("mousedown", (event) => {
				if (this.dialog && this.dialog.open) {
					this.ignoreClickUntil = 0;
					return;
				}

				const select = event.target.closest("select");
				if (!select || select.disabled) return;

				// Block mouse-driven native dropdown and focus flash
				event.preventDefault();
				event.stopImmediatePropagation();
			}, { capture: true, passive: false });

			document.addEventListener("click", (event) => {
				// Swallow stray synthetic click from the touch that just opened the dialog
				if (Date.now() < this.ignoreClickUntil) {
					this.ignoreClickUntil = 0;
					event.preventDefault();
					event.stopImmediatePropagation();
					return;
				}

				const select = event.target.closest("select");
				if (!select || select.disabled || (this.dialog && this.dialog.open)) return;

				event.preventDefault();
				event.stopImmediatePropagation();

				if (Date.now() < this.suppressOpenUntil) return;

				this.open(select, false);
			}, { capture: true });

			document.addEventListener("keydown", (event) => {
				if (this.dialog && this.dialog.open) {
					this.ignoreClickUntil = 0;
					return;
				}

				const select = event.target.closest("select");
				if (!select || select.disabled) return;

				if (
					event.key === "Enter" ||
					event.key === " " ||
					event.key === "ArrowDown" ||
					event.key === "ArrowUp"
				) {
					event.preventDefault();
					this.open(select, true);
				}
			}, { capture: true });
		},

		injectStyles() {
			if (document.getElementById(STYLE_ID)) return;

			const style = document.createElement("style");
			style.id = STYLE_ID;
			style.textContent = CSS;
			document.head.appendChild(style);
		},

		createDialog() {
			if (this.dialog) return;

			const dialog = document.createElement("dialog");
			dialog.id = dialog.className = "ios-select-dialog";

			dialog.innerHTML = `
				<div class="ios-select-dialog__header">
					<div class="ios-select-dialog__search-wrapper">
						<input
							type="text"
							class="ios-select-dialog__search-input"
							placeholder="Search options"
							aria-label="Search options"
						/>
						<button
							type="button"
							class="ios-select-dialog__clear-btn"
							aria-label="Clear search"
						>
							×
						</button>
					</div>
					<button
						type="button"
						class="ios-select-dialog__icon-btn ios-select-dialog__close"
						aria-label="Close"
						autofocus
					>
						×
					</button>
				</div>

				<div
					class="ios-select-dialog__options"
					role="listbox"
				></div>
			`;

			const searchInput = dialog.querySelector(".ios-select-dialog__search-input");
			const clearBtn = dialog.querySelector(".ios-select-dialog__clear-btn");
			const closeButton = dialog.querySelector(".ios-select-dialog__close");

			searchInput.addEventListener("input", (e) => {
				if (!dialog.style.height) {
					dialog.style.height = `${dialog.getBoundingClientRect().height}px`;
				}
				this.filterOptions(e.target.value);
			});

			clearBtn.addEventListener("click", () => {
				searchInput.value = "";
				this.filterOptions("");
				searchInput.focus();
			});

			closeButton.addEventListener("click", () => {
				this.close();
			});

			// Automatically handles native hardware back button via CloseWatcher API
			dialog.addEventListener("cancel", (event) => {
				event.preventDefault();
				this.close();
			});

			// Only reset state if the host closes the dialog directly; never clear DOM asynchronously
			dialog.addEventListener("close", () => {
				if (dialog.open) return;
				this.activeSelect = null;
				this.openedByKeyboard = false;
			});

			document.body.prepend(dialog);
			this.dialog = dialog;
		},

		filterOptions(query) {
			if (!this.dialog) return;

			const cleanQuery = query.trim().toLowerCase();
			const optionsContainer = this.dialog.querySelector(".ios-select-dialog__options");

			// Handle grouped options first
			optionsContainer.querySelectorAll(".ios-select-dialog__group").forEach((group) => {
				const groupLabel = group.getAttribute("aria-label") || "";
				const groupLabelMatches = cleanQuery !== "" && groupLabel.toLowerCase().includes(cleanQuery);
				let hasMatchingChild = false;

				group.querySelectorAll(".ios-select-dialog__option").forEach((option) => {
					const matches = groupLabelMatches || option.textContent.toLowerCase().includes(cleanQuery) || !cleanQuery;
					option.hidden = !matches;
					if (matches) hasMatchingChild = true;
				});

				group.hidden = !(groupLabelMatches || hasMatchingChild || !cleanQuery);
			});

			// Handle standalone options outside groups
			optionsContainer.querySelectorAll(":scope > .ios-select-dialog__option").forEach((option) => {
				option.hidden = Boolean(cleanQuery) && !option.textContent.toLowerCase().includes(cleanQuery);
			});
		},

		buildOptions(select) {
			const fragment = document.createDocumentFragment();
			const selectedIndex = select.selectedIndex;
			let optionCount = 0;

			const appendSeparator = (container) => {
				const separator = document.createElement("hr");
				separator.className = "ios-select-dialog__separator";
				separator.setAttribute("role", "separator");
				container.appendChild(separator);
			};

			const appendOption = (option, container, parentGroup = null) => {
				const optionButton = document.createElement("button");
				const currentIndex = optionCount;
				const isDisabled = select.disabled || option.disabled || Boolean(parentGroup && parentGroup.disabled);

				optionButton.type = "button";
				optionButton.className = "ios-select-dialog__option";
				optionButton.textContent = option.textContent;
				optionButton.disabled = isDisabled;
				optionButton.setAttribute("role", "option");
				optionButton.setAttribute("aria-selected", currentIndex === selectedIndex ? "true" : "false");

				optionButton.addEventListener("click", () => {
					if (isDisabled) return;

					select.selectedIndex = currentIndex;
					select.dispatchEvent(new Event("change", { bubbles: true }));
					this.close();
				});

				container.appendChild(optionButton);
				optionCount += 1;
			};

			const appendChild = (child, container, parentGroup = null) => {
				if (child.tagName === "OPTION") {
					appendOption(child, container, parentGroup);
				} else if (child.tagName === "HR") {
					appendSeparator(container);
				}
			};

			Array.from(select.children).forEach((child) => {
				if (child.tagName === "OPTGROUP") {
					const group = document.createElement("div");
					group.className = "ios-select-dialog__group";
					group.setAttribute("role", "group");

					if (child.label) {
						group.setAttribute("aria-label", child.label);

						const groupLabel = document.createElement("div");
						groupLabel.className = "ios-select-dialog__group-label";
						groupLabel.textContent = child.label;
						group.appendChild(groupLabel);
					}

					if (child.disabled) {
						group.setAttribute("aria-disabled", "true");
					}

					Array.from(child.children).forEach((groupChild) => {
						appendChild(groupChild, group, child);
					});

					fragment.appendChild(group);
				} else {
					appendChild(child, fragment);
				}
			});

			return { fragment, optionCount };
		},

		open(select, byKeyboard = false) {
			if (!this.dialog) {
				this.createDialog();
			}

			this.activeSelect = select;
			this.openedByKeyboard = byKeyboard;

			const optionsContainer = this.dialog.querySelector(".ios-select-dialog__options");
			const searchInput = this.dialog.querySelector(".ios-select-dialog__search-input");
			const closeButton = this.dialog.querySelector(".ios-select-dialog__close");

			// Reset UI and swap options atomically so stale close events can never empty the dialog
			this.dialog.style.height = "";
			searchInput.value = "";

			const { fragment, optionCount } = this.buildOptions(select);
			optionsContainer.replaceChildren(fragment);

			this.dialog.classList.toggle("ios-select-dialog--few-options", optionCount <= 4);

			if (!this.dialog.open) {
				// Prevent <dialog>.close() from automatically restoring focus onto <select> on touch/mouse
				if (!byKeyboard && document.activeElement === select) {
					select.blur();
				}

				history.pushState({ iosSelectOpen: true }, "");
				this.dialog.showModal();
			}

			const selectedOption = optionsContainer.querySelector('[aria-selected="true"]');
			(selectedOption || closeButton).focus();
		},

		close() {
			if (!this.dialog || !this.dialog.open) return;

			const selectToFocus = this.openedByKeyboard ? this.activeSelect : null;

			this.activeSelect = null;
			this.openedByKeyboard = false;
			this.suppressOpenUntil = Date.now() + REOPEN_COOLDOWN_MS;
			this.dialog.close();

			if (selectToFocus) {
				selectToFocus.focus({ preventScroll: true });
			}
		}
	};

	window.IOSSelect = IOSSelect;

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", () => {
			IOSSelect.init();
		});
	} else {
		IOSSelect.init();
	}
})(window, document);
