(function (window, document) {
	"use strict";

	const STYLE_ID = "ios-select-dialog-styles";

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
		pendingTouchSelect: null,
		pendingTouchId: null,
		pendingTouchStartX: 0,
		pendingTouchStartY: 0,
		pendingTouchMoved: false,
		ignoreClickUntil: 0,
		suppressOpenUntil: 0,

		resetPendingTouch() {
			this.pendingTouchSelect = null;
			this.pendingTouchId = null;
			this.pendingTouchStartX = 0;
			this.pendingTouchStartY = 0;
			this.pendingTouchMoved = false;
		},

		init() {
			this.injectStyles();
			this.createDialog();

			// Ensure modal closes cleanly if host app navigates away
			window.addEventListener("popstate", () => {
				if (this.dialog && this.dialog.open) {
					this.close();
				}
			});

			const handleDown = (event) => {
				// Clear ghost-click guard once a new user interaction starts inside the open dialog
				if (this.dialog && this.dialog.open) {
					if (
						event.type === "touchstart" ||
						(event.type === "pointerdown" && event.pointerType !== "touch")
					) {
						this.ignoreClickUntil = 0;
					}
					return;
				}

				// Cancel pending tap if a second finger touches down anywhere (pinch / multi-touch scroll)
				if (event.type === "touchstart" && event.touches.length > 1) {
					this.resetPendingTouch();
				}

				const select = event.target.closest("select");

				if (!select || select.disabled) return;

				// Leave touchstart and non-mouse pointerdown un-prevented so native :active and scrolling still work;
				// still record pendingTouchSelect during suppressOpenUntil so touchend blocks the native picker.
				if (event.type === "touchstart") {
					if (event.touches.length !== 1) return;

					const touch = event.changedTouches[0];
					if (!touch) return;

					this.pendingTouchSelect = select;
					this.pendingTouchId = touch.identifier;
					this.pendingTouchStartX = touch.clientX;
					this.pendingTouchStartY = touch.clientY;
					this.pendingTouchMoved = false;
					return;
				}

				if (event.type === "pointerdown" && event.pointerType !== "mouse") {
					return;
				}

				// Prevent mouse-driven native picker opening or focusing/zooming the element
				event.preventDefault();
				event.stopImmediatePropagation();
			};

			// Keep touchstart passive so native :active and scrolling work; block native picker on touchend/mousedown/click
			document.addEventListener("pointerdown", handleDown, { capture: true, passive: false });
			document.addEventListener("touchstart", handleDown, { capture: true, passive: true });
			document.addEventListener("mousedown", handleDown, { capture: true, passive: false });

			document.addEventListener("touchmove", (event) => {
				if (!this.pendingTouchSelect || this.pendingTouchMoved) return;

				const touch = Array.from(event.changedTouches).find(
					(t) => t.identifier === this.pendingTouchId
				);

				if (!touch) return;

				const dx = touch.clientX - this.pendingTouchStartX;
				const dy = touch.clientY - this.pendingTouchStartY;

				// Treat movement beyond tap jitter as a scroll/drag gesture
				if (Math.hypot(dx, dy) > 10) {
					this.pendingTouchMoved = true;
				}
			}, { capture: true, passive: true });

			window.addEventListener("scroll", () => {
				if (this.pendingTouchSelect) {
					this.resetPendingTouch();
				}
			}, { capture: true, passive: true });

			document.addEventListener("touchend", (event) => {
				if (!this.pendingTouchSelect) return;

				const touch = Array.from(event.changedTouches).find(
					(t) => t.identifier === this.pendingTouchId
				);

				if (!touch) return;

				const select = this.pendingTouchSelect;
				const moved = this.pendingTouchMoved;

				this.resetPendingTouch();

				if (select.disabled || (this.dialog && this.dialog.open)) return;

				if (moved) return;

				// touchend event.target stays pinned to touchstart's target, so hit-test actual release coordinates
				const endTarget = document.elementFromPoint(touch.clientX, touch.clientY);
				const endSelect = endTarget ? endTarget.closest("select") : null;

				if (endSelect !== select) return;

				event.preventDefault();
				event.stopImmediatePropagation();

				if (Date.now() < this.suppressOpenUntil) return;

				// Guard against any synthetic click fired after touchend
				this.ignoreClickUntil = Date.now() + 400;

				this.open(select);
			}, { capture: true, passive: false });

			document.addEventListener("touchcancel", () => {
				this.resetPendingTouch();
			}, { capture: true });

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

				this.open(select);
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
					this.open(select);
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
					const currentHeight = dialog.getBoundingClientRect().height;
					dialog.style.height = `${currentHeight}px`;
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

			dialog.addEventListener("close", () => {
				// Ignore stale async close events if the dialog was already reopened
				if (dialog.open) return;

				const selectToFocus = this.activeSelect;
				dialog.style.height = "";
				searchInput.value = "";
				this.filterOptions("");
				this.clearDialog();
				this.activeSelect = null;

				if (selectToFocus) {
					selectToFocus.focus({ preventScroll: true });
				}
			});

			document.body.prepend(dialog);

			this.dialog = dialog;
		},

		filterOptions(query) {
			if (!this.dialog) return;

			const cleanQuery = query.trim().toLowerCase();
			const optionsContainer = this.dialog.querySelector(".ios-select-dialog__options");

			// Handle grouped options first
			const groups = optionsContainer.querySelectorAll(".ios-select-dialog__group");
			groups.forEach((group) => {
				const groupLabel = group.getAttribute("aria-label") || "";
				const groupLabelMatches = cleanQuery !== "" && groupLabel.toLowerCase().includes(cleanQuery);
				const groupOptions = group.querySelectorAll(".ios-select-dialog__option");
				let hasMatchingChild = false;

				groupOptions.forEach((option) => {
					const text = option.textContent.toLowerCase();
					const optionMatches = text.includes(cleanQuery);

					if (groupLabelMatches || optionMatches || !cleanQuery) {
						option.removeAttribute("hidden");
						hasMatchingChild = true;
					} else {
						option.setAttribute("hidden", "");
					}
				});

				if (groupLabelMatches || hasMatchingChild || !cleanQuery) {
					group.removeAttribute("hidden");
				} else {
					group.setAttribute("hidden", "");
				}
			});

			// Handle standalone options outside groups
			const standaloneOptions = optionsContainer.querySelectorAll(":scope > .ios-select-dialog__option");
			standaloneOptions.forEach((option) => {
				const text = option.textContent.toLowerCase();
				if (text.includes(cleanQuery) || !cleanQuery) {
					option.removeAttribute("hidden");
				} else {
					option.setAttribute("hidden", "");
				}
			});
		},

		clearDialog() {
			if (!this.dialog) return;

			this.dialog.querySelector(
				".ios-select-dialog__options"
			).replaceChildren();
		},

		open(select) {
			if (!this.dialog) {
				this.createDialog();
			}

			if (this.dialog.open) {
				this.close();
			}

			this.clearDialog();
			this.dialog.style.height = "";

			const searchInput = this.dialog.querySelector(
				".ios-select-dialog__search-input"
			);

			if (searchInput) {
				searchInput.value = "";
			}

			this.activeSelect = select;

			this.dialog.classList.remove(
				"ios-select-dialog--few-options"
			);

			const optionsContainer = this.dialog.querySelector(
				".ios-select-dialog__options"
			);

			const closeButton = this.dialog.querySelector(
				".ios-select-dialog__close"
			);

			const selectedIndex = select.selectedIndex;
			let optionIndex = 0;

			const addSeparator = (container) => {
				const separator = document.createElement("hr");

				separator.className = "ios-select-dialog__separator";
				separator.setAttribute("role", "separator");

				container.appendChild(separator);
			};

			const addOption = (option, container, parentGroup = null) => {
				const optionButton = document.createElement("button");

				const currentIndex = optionIndex;

				const isDisabled =
					select.disabled ||
					option.disabled ||
					Boolean(parentGroup && parentGroup.disabled);

				optionButton.type = "button";
				optionButton.className = "ios-select-dialog__option";
				optionButton.textContent = option.textContent;
				optionButton.disabled = isDisabled;
				optionButton.setAttribute("role", "option");
				optionButton.setAttribute(
					"aria-selected",
					currentIndex === selectedIndex ? "true" : "false"
				);

				optionButton.addEventListener("click", () => {
					if (isDisabled) return;

					select.selectedIndex = currentIndex;

					select.dispatchEvent(
						new Event("change", {
							bubbles: true
						})
					);

					this.close();
				});

				container.appendChild(optionButton);
				optionIndex += 1;
			};

			const addChild = (child, container, parentGroup = null) => {
				if (child.tagName === "OPTION") {
					addOption(child, container, parentGroup);
				} else if (child.tagName === "HR") {
					addSeparator(container);
				}
			};

			Array.from(select.children).forEach((child) => {
				if (child.tagName === "OPTGROUP") {
					const group = document.createElement("div");

					group.className = "ios-select-dialog__group";
					group.setAttribute("role", "group");

					if (child.label) {
						group.setAttribute("aria-label", child.label);
					}

					if (child.disabled) {
						group.setAttribute("aria-disabled", "true");
					}

					if (child.label) {
						const groupLabel = document.createElement("div");

						groupLabel.className = "ios-select-dialog__group-label";
						groupLabel.textContent = child.label;

						group.appendChild(groupLabel);
					}

					Array.from(child.children).forEach((groupChild) => {
						addChild(groupChild, group, child);
					});

					optionsContainer.appendChild(group);
				} else {
					addChild(child, optionsContainer);
				}
			});

			if (optionIndex <= 4) {
				this.dialog.classList.add(
					"ios-select-dialog--few-options"
				);
			}

			history.pushState({ iosSelectOpen: true }, "");
			this.dialog.showModal();

			const selectedOption = optionsContainer.querySelector(
				'[aria-selected="true"]'
			);

			(selectedOption || closeButton).focus();
		},

		close() {
			if (!this.dialog || !this.dialog.open) return;

			this.suppressOpenUntil = Date.now() + 400;
			this.dialog.close();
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