window.__ModuleLoader__.load({
	id: "@stephen1620/dsh-tomato-board",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		//#region src/client/icons.tsx
		function IconChevronDown({ size = 14, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: size,
				height: size,
				className,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				focusable: "false",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m4 6 4 4 4-4" })
			});
		}
		function IconClose({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: size,
				height: size,
				className,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				"aria-hidden": "true",
				focusable: "false",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m4 4 8 8M12 4l-8 8" })
			});
		}
		function IconCopy({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				className,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.3",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "5.5",
					y: "5.5",
					width: "8",
					height: "8",
					rx: "1.5"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10.5 3.5V3A1.5 1.5 0 0 0 9 1.5H3A1.5 1.5 0 0 0 1.5 3v6A1.5 1.5 0 0 0 3 10.5h.5" })]
			});
		}
		function IconRefresh({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: size,
				height: size,
				className,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				focusable: "false",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13 6a5.2 5.2 0 1 0 .1 3M13 2.5V6H9.5" })
			});
		}
		//#endregion
		//#region src/client/apple-icons.tsx
		const strokeProps = (size, className) => ({
			width: size,
			height: size,
			viewBox: "0 0 20 20",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 1.55,
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className,
			"aria-hidden": true,
			focusable: false
		});
		function IconKanban({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "2.75",
						y: "3.25",
						width: "4.25",
						height: "13.5",
						rx: "1.25"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "7.9",
						y: "3.25",
						width: "4.2",
						height: "9.25",
						rx: "1.25"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "13",
						y: "3.25",
						width: "4.25",
						height: "11.5",
						rx: "1.25"
					})
				]
			});
		}
		function IconCalendar({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "2.75",
						y: "4.25",
						width: "14.5",
						height: "13",
						rx: "2.25"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.75 8.25h14.5M6.75 2.75v2.75M13.25 2.75v2.75" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "7",
						cy: "11.8",
						r: "0.8",
						fill: "currentColor",
						stroke: "none"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "10",
						cy: "11.8",
						r: "0.8",
						fill: "currentColor",
						stroke: "none"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "13",
						cy: "11.8",
						r: "0.8",
						fill: "currentColor",
						stroke: "none"
					})
				]
			});
		}
		function IconGitPullRequest({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "5.25",
						cy: "5.25",
						r: "2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "5.25",
						cy: "14.75",
						r: "2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "14.75",
						cy: "14.75",
						r: "2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5.25 7.25v5.5M14.75 12.75V8.25a3 3 0 0 0-3-3h-2.5" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m11.25 3.25-2 2 2 2" })
				]
			});
		}
		function IconUsers({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "7.75",
						cy: "7.25",
						r: "2.75"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 16c0-2.6 2.1-4.5 4.75-4.5S12.5 13.4 12.5 16" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "13.75",
						cy: "8.1",
						r: "2.1"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13.25 11.9c2.1.25 3.75 1.85 3.75 4.1" })
				]
			});
		}
		function IconSearch({ size = 15, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "9",
					cy: "9",
					r: "5.5"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m13.2 13.2 3.3 3.3" })]
			});
		}
		function IconSliders({ size = 15, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 6h8.5M14.5 6H17M3 10h2.5M8.5 10H17M3 14h10.5M16.5 14H17" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "13",
						cy: "6",
						r: "1.5"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "7",
						cy: "10",
						r: "1.5"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "15",
						cy: "14",
						r: "1.5"
					})
				]
			});
		}
		function IconEyeOff({ size = 14, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.2 3.2 16.8 16.8" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8.6 8.6a2 2 0 0 0 2.8 2.8" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6.2 6.4C4.5 7.4 3.2 8.9 2.5 10c1.4 2.4 4.2 4.5 7.5 4.5 1.1 0 2.1-.2 3-.6" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9.6 5.5c.1 0 .3 0 .4 0 3.3 0 6.1 2.1 7.5 4.5-.5.9-1.2 1.8-2.1 2.5" })
				]
			});
		}
		function IconEye({ size = 14, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 10c1.4-2.5 4.2-4.5 7.5-4.5s6.1 2 7.5 4.5c-1.4 2.5-4.2 4.5-7.5 4.5S3.9 12.5 2.5 10Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "10",
					cy: "10",
					r: "2.25"
				})]
			});
		}
		function IconChevronLeft({ size = 15, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...strokeProps(size, className),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m12.25 4.75-5.25 5.25 5.25 5.25" })
			});
		}
		function IconChevronRight({ size = 15, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...strokeProps(size, className),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m7.75 4.75 5.25 5.25-5.25 5.25" })
			});
		}
		function IconEdit({ size = 14, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...strokeProps(size, className),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13.5 3.75a1.8 1.8 0 0 1 2.55 2.55L7.1 15.25l-3.6.95.95-3.6 9.05-8.85Z" })
			});
		}
		function IconTrash({ size = 14, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.75 5.5h12.5M7.5 5.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5M5.25 5.5l.75 10.5a1.5 1.5 0 0 0 1.5 1.4h5a1.5 1.5 0 0 0 1.5-1.4l.75-10.5" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8.5 9v5M11.5 9v5" })]
			});
		}
		function IconPlus({ size = 14, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...strokeProps(size, className),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10 4.25v11.5M4.25 10h11.5" })
			});
		}
		function IconFolderGit({ size = 14, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.75 6a1.75 1.75 0 0 1 1.75-1.75h3.2l1.6 1.75h6.2a1.75 1.75 0 0 1 1.75 1.75v6.5A1.75 1.75 0 0 1 15.5 16h-11a1.75 1.75 0 0 1-1.75-1.75V6Z" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "8",
						cy: "11.5",
						r: "1.2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "12",
						cy: "11.5",
						r: "1.2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9.2 11.5h1.6" })
				]
			});
		}
		function IconSparkles({ size = 14, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...strokeProps(size, className),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10 2.75 11.4 7.6 16.25 9 11.4 10.4 10 15.25 8.6 10.4 3.75 9 8.6 7.6 10 2.75Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M15.75 13.25v3M14.25 14.75h3" })]
			});
		}
		function IconArrowRight({ size = 12, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...strokeProps(size, className),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.5 10h13m-4-4 4 4-4 4" })
			});
		}
		function IconClearX({ size = 13, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...strokeProps(size, className),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5.5 5.5 14.5 14.5M14.5 5.5l-9 9" })
			});
		}
		function IconBrandTomato({ size = 18 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				focusable: "false",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M12 6.2C12 4.3 13.6 3.2 15.5 3.8C14.3 5.2 13 6 12 6.3C11 6 9.7 5.2 8.5 3.8C10.4 3.2 12 4.3 12 6.2Z",
						fill: "#34C759"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "4",
						y: "7.5",
						width: "4.4",
						height: "12",
						rx: "1.6",
						fill: "#FFFFFF",
						fillOpacity: "0.95"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "9.8",
						y: "7.5",
						width: "4.4",
						height: "8.4",
						rx: "1.6",
						fill: "#FFFFFF",
						fillOpacity: "0.88"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "15.6",
						y: "7.5",
						width: "4.4",
						height: "10.4",
						rx: "1.6",
						fill: "#FFFFFF",
						fillOpacity: "0.92"
					})
				]
			});
		}
		function IconTomatoBadge({ size = 18 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				focusable: "false",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
						id: "tomato-nav-badge",
						x1: "2",
						y1: "2",
						x2: "22",
						y2: "22",
						gradientUnits: "userSpaceOnUse",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FF6B57"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
								offset: "55%",
								stopColor: "#FF3B30"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#D70040"
							})
						]
					}) }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "1.5",
						y: "1.5",
						width: "21",
						height: "21",
						rx: "5.5",
						fill: "url(#tomato-nav-badge)"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M12 6.3C12 4.6 13.4 3.6 15.1 4.1C14 5.4 12.9 6.1 12 6.4C11.1 6.1 10 5.4 8.9 4.1C10.6 3.6 12 4.6 12 6.3Z",
						fill: "#34C759"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "5",
						y: "8",
						width: "3.8",
						height: "10.2",
						rx: "1.3",
						fill: "#FFFFFF",
						fillOpacity: "0.95"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "10.1",
						y: "8",
						width: "3.8",
						height: "7.1",
						rx: "1.3",
						fill: "#FFFFFF",
						fillOpacity: "0.88"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "15.2",
						y: "8",
						width: "3.8",
						height: "8.8",
						rx: "1.3",
						fill: "#FFFFFF",
						fillOpacity: "0.92"
					})
				]
			});
		}
		//#endregion
		//#region src/client/item-type-colors.ts
		const TYPE_TONES = {
			Story: "#0e94a8",
			EnablerStory: "#007aff",
			Task: "#5856d6",
			跟踪任务: "#c63b84",
			Bug: "#ff3b30",
			缺陷: "#ff3b30",
			测试缺陷: "#ff9500",
			Epic: "#af52de",
			Feature: "#34c759"
		};
		function typeTone(type) {
			if (TYPE_TONES[type]) return TYPE_TONES[type];
			const palette = [
				"#0e94a8",
				"#007aff",
				"#5856d6",
				"#ff3b30",
				"#ff9500",
				"#34c759",
				"#c63b84",
				"#af52de"
			];
			return palette[[...type].reduce((hash, char) => hash + char.charCodeAt(0), 0) % palette.length];
		}
		//#endregion
		//#region \0dsh-css:/Users/gengfeng/dsh-tomato-board/plugins/tomato-board/src/client/tomato-link-button.module.css.mjs
		const css$5 = ".AFUbiG_button.AFUbiG_button{box-sizing:border-box;width:24px;min-width:24px;height:24px;min-height:24px;color:var(--dsw-alias-label-tertiary,#8e8e93);cursor:pointer;vertical-align:middle;background:0 0;border:0;border-radius:7px;flex:none;justify-content:center;align-items:center;padding:0;transition:background .15s cubic-bezier(.22,1,.36,1),color .15s cubic-bezier(.22,1,.36,1),transform .11s cubic-bezier(.22,1,.36,1);display:inline-flex}.AFUbiG_button.AFUbiG_button:hover:not(:disabled){color:var(--dsw-alias-state-business-primary,#007aff);background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#007aff) 10%, transparent)}.AFUbiG_button.AFUbiG_button:active:not(:disabled){transform:scale(.94)}.AFUbiG_button.AFUbiG_button:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#007aff);outline-offset:1px}.AFUbiG_button.AFUbiG_button:disabled{cursor:not-allowed;opacity:.38}.AFUbiG_button svg{flex:none;display:block}";
		const tagId$5 = "@stephen1620/dsh-tomato-board/tomato-link-button.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$5) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@stephen1620/dsh-tomato-board";
			tag.dataset.pluginCss = tagId$5;
			tag.textContent = css$5;
			document.head.appendChild(tag);
		}
		var tomato_link_button_module_css_default = { "button": "AFUbiG_button" };
		//#endregion
		//#region src/client/TomatoLinkButton.tsx
		function externalUrl(value) {
			if (typeof value !== "string" || !value) return "";
			try {
				const url = new URL(value);
				if (url.protocol !== "https:" && url.protocol !== "http:") return "";
				const host = url.hostname.toLowerCase();
				if (host === "localhost" || host === "127.0.0.1" || host === "::1" || host.endsWith(".localhost")) return "";
				return url.toString();
			} catch {
				return "";
			}
		}
		async function resolveTomatoUrl(itemKey) {
			const response = await fetch(`/api/tomato-board/open/${encodeURIComponent(itemKey)}`, { headers: { accept: "application/json" } });
			const body = await response.json();
			return response.ok ? externalUrl(body.tomatoUrl) : "";
		}
		/** Opens the configured Tomato item page in the system browser. */
		function TomatoLinkButton({ itemKey, tomatoUrl = "", disabled = false }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: tomato_link_button_module_css_default.button,
				disabled: disabled || !itemKey,
				title: "在番茄中查看",
				"aria-label": `在番茄中查看 ${itemKey}`,
				onClick: (event) => {
					event.stopPropagation();
					const known = externalUrl(tomatoUrl);
					if (known) {
						window.open(known, "_blank", "noopener,noreferrer");
						return;
					}
					resolveTomatoUrl(itemKey).then((url) => {
						if (url) window.open(url, "_blank", "noopener,noreferrer");
					}).catch(() => {});
				},
				onKeyDown: (event) => {
					if (event.key === "Enter" || event.key === " ") event.stopPropagation();
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					width: "14",
					height: "14",
					viewBox: "0 0 16 16",
					fill: "none",
					"aria-hidden": "true",
					focusable: "false",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M9 3h4v4M13 3 7 9M6 3H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-2",
						stroke: "currentColor",
						strokeWidth: "1.4",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			});
		}
		//#endregion
		//#region \0dsh-css:/Users/gengfeng/dsh-tomato-board/plugins/tomato-board/src/client/tomato-board.module.css.mjs
		const css$4 = "._9lHw_W_topbarAction{border:.5px solid var(--dsw-alias-border-l2,#0000001a);min-height:28px;color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-bg-layer-1,#fff);cursor:pointer;font:inherit;letter-spacing:-.01em;white-space:nowrap;border-radius:9px;align-items:center;gap:7px;padding:4px 10px;font-size:12px;font-weight:550;transition:background .18s cubic-bezier(.22,1,.36,1),border-color .18s cubic-bezier(.22,1,.36,1),transform .12s cubic-bezier(.22,1,.36,1);display:inline-flex;box-shadow:0 1px 2px #0000000a}._9lHw_W_topbarAction:hover{border-color:color-mix(in srgb, var(--tomato-accent,#007aff) 38%, var(--dsw-alias-border-l2,#0000001a));background:var(--dsw-alias-interactive-bg-hover,#7676801f)}._9lHw_W_topbarAction:active{transform:scale(.975)}._9lHw_W_topbarAction:focus-visible{outline:2px solid var(--tomato-accent,#007aff);outline-offset:2px}._9lHw_W_topbarAction ._9lHw_W_tomatoIcon{border-radius:5px;width:16px;height:16px;font-size:9.5px}._9lHw_W_tomatoIcon{color:#fff;background:linear-gradient(145deg,#ff6b57,#d70040);border-radius:6.5px;flex:none;place-items:center;width:22px;height:22px;font-size:11px;font-weight:700;display:inline-grid;box-shadow:0 2px 6px #ff3b3047,inset 0 .5px #ffffff61}._9lHw_W_transitionTrigger{align-items:center;gap:6px;display:inline-flex}._9lHw_W_transitionCaption{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:12px}._9lHw_W_transitionTrigger strong{color:var(--dsw-alias-label-primary,#1d1d1f);font-size:12px;font-weight:600}._9lHw_W_transitionDivider{background:var(--dsw-alias-border-l2,#0000001f);width:.5px;height:14px;margin:0 2px}._9lHw_W_transitionAction{color:var(--tomato-accent,var(--dsw-alias-state-business-primary,#007aff));font-size:12px;font-weight:600}._9lHw_W_transitionChevron{color:var(--tomato-accent,var(--dsw-alias-state-business-primary,#007aff));transition:transform .18s cubic-bezier(.22,1,.36,1)}._9lHw_W_transitionTrigger[aria-expanded=true] ._9lHw_W_transitionChevron{transform:rotate(180deg)}._9lHw_W_workbench{--tomato-accent:var(--dsw-alias-state-business-primary,#007aff);--tomato-accent-soft:color-mix(in srgb, var(--tomato-accent) 13%, transparent);--tomato-accent-border:color-mix(in srgb, var(--tomato-accent) 36%, transparent);--tb-spring:cubic-bezier(.22, 1, .36, 1);--tb-hairline:var(--apple-border,color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 90%, transparent));--tb-sidebar-bg:var(--apple-sidebar,color-mix(in srgb, var(--dsw-alias-bg-layer-1,#f6f6f8) 80%, transparent));--tb-glass:var(--apple-surface,var(--dsw-alias-bg-layer-1,#fff));--tb-glass-strong:var(--apple-surface-elevated,var(--dsw-alias-bg-layer-2,#fff));--tb-segment-track:color-mix(in srgb, var(--dsw-alias-bg-overlay,#7676801f) 78%, transparent);--tb-segment-active:var(--apple-seg-active,var(--dsw-alias-bg-layer-1,#fff));--tb-shadow-card:0 1px 2.5px #0000000b, 0 0 0 .5px var(--tb-hairline);--tb-shadow-card-hover:0 8px 22px #00000017, 0 1.5px 4px #0000000d, 0 0 0 .5px color-mix(in srgb, var(--tomato-accent) 30%, var(--tb-hairline));--tb-shadow-pill:0 1px 3px #0000001a, 0 0 0 .5px #0000000d;--tb-shadow-float:0 20px 52px #00000029, 0 3px 10px #00000012, 0 0 0 .5px var(--tb-hairline);width:100%;height:100%;min-height:0;color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-bg-base,#f5f5f7);font-family:-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"SF Pro Display\", \"PingFang SC\", \"Helvetica Neue\", var(--dsw-font-family,sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;flex-direction:column;display:flex;position:relative;overflow:hidden}._9lHw_W_shell{flex-direction:row}._9lHw_W_sidebar{background:var(--tb-sidebar-bg);-webkit-backdrop-filter:blur(28px)saturate(185%);border-right:.5px solid var(--tb-hairline);z-index:15;flex-direction:column;flex:0 0 204px;width:204px;padding:14px 10px 12px;display:flex}._9lHw_W_brand{align-items:center;gap:10px;padding:2px 8px 18px;display:flex}._9lHw_W_brandMark{color:#fff;background:linear-gradient(145deg,#ff6b57,#ff3b30 55%,#d70040);border-radius:8.5px;flex-shrink:0;justify-content:center;align-items:center;width:30px;height:30px;display:flex;box-shadow:0 3px 9px #ff3b304d,inset 0 .5px #ffffff6b}._9lHw_W_brandMarkSmall{color:#fff;background:linear-gradient(145deg,#ff6b57,#ff3b30 55%,#d70040);border-radius:7px;flex-shrink:0;justify-content:center;align-items:center;width:24px;height:24px;display:flex;box-shadow:0 2px 6px #ff3b3047,inset 0 .5px #ffffff61}._9lHw_W_brandText{min-width:0}._9lHw_W_brandTitle{letter-spacing:-.02em;font-size:14px;font-weight:600;line-height:1.2}._9lHw_W_brandSub{color:var(--dsw-alias-label-tertiary,#8e8e93);margin-top:1px;font-size:11px}._9lHw_W_navList{flex-direction:column;flex:1;gap:3px;display:flex}._9lHw_W_navItem{width:100%;color:var(--dsw-alias-label-secondary,#6e6e73);font:inherit;text-align:left;cursor:pointer;transition:background .18s var(--tb-spring), color .18s var(--tb-spring), transform .11s var(--tb-spring);background:0 0;border:0;border-radius:9px;align-items:center;gap:9px;padding:7.5px 10px;font-size:13px;font-weight:500;display:flex}._9lHw_W_navItem:hover{background:var(--dsw-alias-bg-overlay,#7676801a);color:var(--dsw-alias-label-primary,#1d1d1f)}._9lHw_W_navItem:active{transform:scale(.985)}._9lHw_W_navItemActive{background:var(--tomato-accent-soft);color:var(--tomato-accent);font-weight:600}._9lHw_W_navItemActive:hover{background:color-mix(in srgb, var(--tomato-accent) 16%, transparent);color:var(--tomato-accent)}._9lHw_W_navIcon{flex-shrink:0;justify-content:center;align-items:center;width:17px;height:17px;display:inline-flex}._9lHw_W_navBadge{background:var(--dsw-alias-bg-overlay,#7676801f);color:var(--dsw-alias-label-secondary,#6e6e73);font-variant-numeric:tabular-nums;border-radius:999px;margin-left:auto;padding:1.5px 7px;font-size:10.5px;font-weight:600}._9lHw_W_navItemActive ._9lHw_W_navBadge{background:color-mix(in srgb, var(--tomato-accent) 18%, transparent);color:var(--tomato-accent)}._9lHw_W_sidebarFooter{border-top:.5px solid var(--tb-hairline);color:var(--dsw-alias-label-tertiary,#8e8e93);flex-direction:column;gap:5px;margin-top:8px;padding:10px 8px 2px;font-size:11px;display:flex}._9lHw_W_footerRow{justify-content:space-between;align-items:center;gap:6px;display:flex}._9lHw_W_footerAssignee{text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary,#6e6e73);font-weight:500;overflow:hidden}._9lHw_W_statusDot{background:#34c759;border-radius:999px;width:7px;height:7px;margin-right:6px;display:inline-block}._9lHw_W_statusDotWarn{background:#ff9500}._9lHw_W_statusDotPulse{background:#ff9500;animation:1.2s ease-in-out infinite _9lHw_W_tb-pulse}@keyframes _9lHw_W_tb-pulse{0%,to{opacity:1}50%{opacity:.4}}._9lHw_W_main{flex-direction:column;flex:1;min-width:0;height:100%;display:flex;overflow:hidden}._9lHw_W_topbar{z-index:20;background:var(--tb-glass);border-bottom:.5px solid var(--tb-hairline);flex:none;justify-content:space-between;align-items:center;gap:14px;min-height:54px;padding:10px 20px;display:flex;position:relative}._9lHw_W_topbarTitleWrap{flex:0 auto;min-width:0}._9lHw_W_topbarTitleWrap h1{letter-spacing:-.02em;white-space:nowrap;text-overflow:ellipsis;margin:0;font-size:16px;font-weight:600;line-height:1.25;overflow:hidden}._9lHw_W_topbarSub{color:var(--dsw-alias-label-secondary,#6e6e73);white-space:nowrap;text-overflow:ellipsis;margin:1px 0 0;font-size:11.5px;overflow:hidden}._9lHw_W_compactNav{background:var(--tb-sidebar-bg);border-bottom:.5px solid var(--tb-hairline);scrollbar-width:none;flex-shrink:0;gap:4px;padding:7px 12px;display:none;overflow-x:auto}._9lHw_W_compactNav::-webkit-scrollbar{display:none}._9lHw_W_compactTab{font:inherit;color:var(--dsw-alias-label-secondary,#6e6e73);cursor:pointer;white-space:nowrap;transition:background .18s var(--tb-spring), color .18s var(--tb-spring);background:0 0;border:0;border-radius:999px;align-items:center;gap:5px;padding:5px 11px;font-size:12px;font-weight:500;display:inline-flex}._9lHw_W_compactTabActive{background:var(--tomato-accent-soft);color:var(--tomato-accent);font-weight:600}._9lHw_W_header{z-index:20;background:var(--tb-glass);border-bottom:.5px solid var(--tb-hairline);flex:none;grid-template-columns:1fr auto 1fr;align-items:center;gap:14px;min-height:54px;padding:9px 18px;display:grid;position:relative}._9lHw_W_header:after{content:none}._9lHw_W_headerBrand{flex:none;justify-self:start;align-items:center;gap:9px;display:flex}._9lHw_W_headerBrand h1{letter-spacing:-.02em;white-space:nowrap;margin:0;font-size:14.5px;font-weight:650}._9lHw_W_header ._9lHw_W_actions{justify-self:end}._9lHw_W_boardSubbar{z-index:15;flex:none;justify-content:space-between;align-items:center;gap:12px;padding:10px 18px 2px;display:flex;position:relative}._9lHw_W_boardSubbarSummary{min-width:0;color:var(--dsw-alias-label-secondary,#6e6e73);font-variant-numeric:tabular-nums;white-space:nowrap;text-overflow:ellipsis;font-size:12px;overflow:hidden}._9lHw_W_teamTabPanel{flex-direction:column}._9lHw_W_pageTabs{z-index:1;background:var(--tb-segment-track);border:.5px solid color-mix(in srgb, var(--tb-hairline) 80%, transparent);scrollbar-width:none;border-radius:10px;justify-self:center;align-items:center;gap:2px;width:fit-content;max-width:100%;padding:3px;display:inline-flex;position:relative;overflow-x:auto}._9lHw_W_pageTabs::-webkit-scrollbar{display:none}._9lHw_W_pageTabs button{color:var(--dsw-alias-label-secondary,#6e6e73);cursor:pointer;font:inherit;letter-spacing:-.01em;white-space:nowrap;transition:background .18s var(--tb-spring), color .18s var(--tb-spring), box-shadow .18s var(--tb-spring), transform .11s var(--tb-spring);background:0 0;border:0;border-radius:7.5px;align-items:center;gap:6px;padding:5px 12px;font-size:12.5px;font-weight:500;line-height:16px;display:inline-flex;position:relative}._9lHw_W_pageTabs button:after{content:none}._9lHw_W_pageTabs button:hover{color:var(--dsw-alias-label-primary,#1d1d1f)}._9lHw_W_pageTabs button:active{transform:scale(.97)}._9lHw_W_pageTabs button[aria-current=page]{color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--tb-segment-active);box-shadow:var(--tb-shadow-pill);font-weight:600}._9lHw_W_pageTabs button:focus-visible{outline:2px solid var(--tomato-accent);outline-offset:2px}._9lHw_W_segIcon{opacity:.82;display:inline-flex}._9lHw_W_titleRow{align-items:center;gap:10px;min-height:32px;display:flex}._9lHw_W_actions{z-index:1;flex-shrink:0;align-items:center;gap:7px;min-height:32px;display:flex;position:relative}._9lHw_W_actions ._9lHw_W_headerIconButton{border:.5px solid var(--tb-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);width:30px;min-width:30px;height:30px;color:var(--dsw-alias-label-secondary,#6e6e73);transition:background .18s var(--tb-spring), border-color .18s var(--tb-spring), color .18s var(--tb-spring), transform .11s var(--tb-spring);border-radius:9px;padding:0;box-shadow:0 1px 2px #00000008}._9lHw_W_actions ._9lHw_W_headerIconButton:hover{border-color:color-mix(in srgb, var(--tomato-accent) 28%, var(--tb-hairline));background:var(--dsw-alias-interactive-bg-hover,#7676801f);color:var(--dsw-alias-label-primary,#1d1d1f)}._9lHw_W_actions ._9lHw_W_headerIconButton:active:not(:disabled){transform:scale(.95)}._9lHw_W_actions ._9lHw_W_headerIconButton:disabled{opacity:.45;cursor:not-allowed}._9lHw_W_searchField{border:.5px solid var(--tb-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#7676801a) 60%, var(--dsw-alias-bg-layer-1,#fff));width:230px;min-height:30px;color:var(--dsw-alias-label-tertiary,#8e8e93);transition:border-color .18s var(--tb-spring), box-shadow .18s var(--tb-spring), background .18s var(--tb-spring);border-radius:9px;align-items:center;gap:6px;padding:0 8px 0 10px;display:flex}._9lHw_W_searchField:focus-within{border-color:var(--tomato-accent);background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 0 0 3px var(--tomato-accent-soft)}._9lHw_W_searchIcon{opacity:.78;flex:none}._9lHw_W_searchField input{min-width:0;color:var(--dsw-alias-label-primary,#1d1d1f);font:inherit;background:0 0;border:0;outline:0;flex:1;font-size:12.5px}._9lHw_W_searchField input::placeholder{color:var(--dsw-alias-label-tertiary,#8e8e93)}._9lHw_W_searchField input::-webkit-search-cancel-button{display:none}._9lHw_W_searchClear{color:var(--dsw-alias-label-tertiary,#8e8e93);cursor:pointer;background:0 0;border:0;border-radius:999px;place-items:center;width:18px;height:18px;padding:0;display:grid}._9lHw_W_searchClear:hover{background:var(--dsw-alias-interactive-bg-hover,#76768026);color:var(--dsw-alias-label-primary,#1d1d1f)}._9lHw_W_kbd{background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#7676801f) 90%, transparent);color:var(--dsw-alias-label-tertiary,#8e8e93);border-radius:5px;flex:none;padding:1.5px 5px;font-family:ui-monospace,SF Mono,Menlo,Monaco,Consolas,monospace;font-size:10px;font-weight:500;line-height:1.3}._9lHw_W_filterMenu{position:relative}._9lHw_W_filterMenu summary{border:.5px solid var(--tb-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);height:30px;color:var(--dsw-alias-label-secondary,#6e6e73);cursor:pointer;white-space:nowrap;transition:background .18s var(--tb-spring), border-color .18s var(--tb-spring), color .18s var(--tb-spring);border-radius:9px;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;list-style:none;display:inline-flex;position:relative;box-shadow:0 1px 2px #00000008}._9lHw_W_filterMenu summary:hover{background:var(--dsw-alias-interactive-bg-hover,#7676801f);color:var(--dsw-alias-label-primary,#1d1d1f)}._9lHw_W_filterMenu summary::-webkit-details-marker{display:none}._9lHw_W_filterTriggerActive{border-color:var(--tomato-accent-border)!important;background:var(--tomato-accent-soft)!important;color:var(--tomato-accent)!important}._9lHw_W_filterLabel{line-height:1}._9lHw_W_filterBadge{background:var(--tomato-accent);color:#fff;font-variant-numeric:tabular-nums;border-radius:999px;place-items:center;min-width:16px;height:16px;padding:0 4.5px;font-size:10px;font-weight:700;display:inline-grid}._9lHw_W_filterPopover{z-index:60;border:.5px solid var(--tb-hairline);background:var(--tb-glass-strong);width:min(500px,100vw - 80px);box-shadow:0 16px 40px #00000024, 0 0 0 .5px var(--tb-hairline);border-radius:16px;gap:12px;padding:15px;display:grid;position:absolute;top:calc(100% + 8px);right:0}._9lHw_W_activeFilterBar{flex-wrap:wrap;flex:none;align-items:center;gap:6px;padding:8px 18px 2px;display:flex}._9lHw_W_activeChip{border:.5px solid var(--tomato-accent-border);background:var(--tomato-accent-soft);color:var(--tomato-accent);font:inherit;cursor:pointer;border-radius:999px;align-items:center;gap:5px;padding:3px 9px;font-size:11px;font-weight:550;display:inline-flex}._9lHw_W_activeChip:hover{background:color-mix(in srgb, var(--tomato-accent) 20%, transparent)}._9lHw_W_resetFilterBtn{color:var(--dsw-alias-label-secondary,#6e6e73);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:999px;padding:3px 8px;font-size:11.5px;font-weight:500}._9lHw_W_resetFilterBtn:hover{color:var(--tomato-accent);background:var(--tomato-accent-soft)}._9lHw_W_assigneeFilter{align-items:flex-start;gap:12px;display:flex}._9lHw_W_assigneeFilter>span{width:48px;color:var(--dsw-alias-label-secondary,#6e6e73);white-space:nowrap;flex:0 0 48px;padding-top:7px;font-size:12.5px;font-weight:500}._9lHw_W_assigneePicker{min-width:var(--assignee-picker-min-width,260px);position:relative}._9lHw_W_assigneeFilter ._9lHw_W_assigneeTrigger{border:.5px solid var(--tb-hairline,#0000001a);width:100%;height:30px;color:var(--dsw-alias-label-secondary,#6e6e73);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);border-radius:999px;justify-content:space-between;align-items:center;gap:12px;padding:0 10px 0 12px;font-size:12px;display:flex;box-shadow:0 1px 2px #00000008}._9lHw_W_assigneeFilter ._9lHw_W_assigneeTrigger:hover{background:var(--dsw-alias-interactive-bg-hover,#7676801f)}._9lHw_W_assigneeTrigger>span{color:var(--dsw-alias-label-primary,#1d1d1f);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}._9lHw_W_assigneeDropdown{z-index:70;width:var(--assignee-dropdown-width,320px);border:.5px solid var(--tb-hairline,#0000001a);background:var(--tb-glass-strong,#fff);box-shadow:0 16px 40px #00000024, 0 0 0 .5px var(--tb-hairline,#0000001a);border-radius:14px;padding:8px;position:absolute;top:calc(100% + 6px);left:0}._9lHw_W_assigneeDropdown>input{border:.5px solid var(--tb-hairline,#0000001a);width:100%;height:32px;color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-bg-base,#f5f5f7);font:inherit;border-radius:9px;outline:0;padding:0 10px;font-size:12.5px}._9lHw_W_assigneeDropdown>input:focus{border-color:var(--tomato-accent,#007aff);box-shadow:0 0 0 3px var(--tomato-accent-soft,#007aff1f)}._9lHw_W_assigneeDropdown>[role=listbox]{max-height:260px;margin-top:6px;overflow:auto}._9lHw_W_assigneeDropdown [role=option]{width:100%;min-height:38px;color:var(--dsw-alias-label-primary,#1d1d1f);text-align:left;cursor:pointer;background:0 0;border:0;border-radius:8px;flex-direction:column;justify-content:center;align-items:flex-start;gap:2px;padding:6px 10px;display:flex}._9lHw_W_assigneeDropdown [role=option]:hover,._9lHw_W_assigneeDropdown [role=option][aria-selected=true]{background:color-mix(in srgb, var(--tomato-accent,#007aff) 12%, transparent)}._9lHw_W_assigneeDropdown strong{font-size:12.5px;font-weight:550}._9lHw_W_assigneeDropdown small{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:10.5px}._9lHw_W_assigneeDropdown p{color:var(--dsw-alias-label-secondary,#6e6e73);text-align:center;margin:0;padding:18px 8px;font-size:11.5px}._9lHw_W_filterRow{align-items:flex-start;gap:12px;display:flex}._9lHw_W_filterRow>span{width:48px;color:var(--dsw-alias-label-secondary,#6e6e73);white-space:nowrap;flex:0 0 48px;padding-top:6px;font-size:12.5px;font-weight:500}._9lHw_W_filterRow>div{flex-wrap:wrap;flex:1;gap:6px;display:flex}._9lHw_W_workspaceSelect{flex:1;min-width:0;display:block;position:relative}._9lHw_W_workspaceSelect>span{flex:1}._9lHw_W_filterRow ._9lHw_W_workspaceTrigger{border:.5px solid var(--tb-hairline);width:100%;min-height:30px;color:var(--dsw-alias-label-secondary,#6e6e73);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);font:inherit;text-align:left;cursor:pointer;border-radius:999px;justify-content:space-between;align-items:center;gap:10px;padding:3px 10px 3px 12px;font-size:12px;display:flex}._9lHw_W_filterRow ._9lHw_W_workspaceTrigger:hover{background:var(--dsw-alias-interactive-bg-hover,#7676801f)}._9lHw_W_filterRow ._9lHw_W_workspaceTrigger>span{min-width:0;color:var(--dsw-alias-label-primary,#1d1d1f);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}._9lHw_W_workspaceChevron{color:var(--dsw-alias-label-tertiary,#8e8e93);transition:transform .18s var(--tb-spring);flex:none;display:inline-flex}._9lHw_W_workspaceTrigger[aria-expanded=true] ._9lHw_W_workspaceChevron{color:var(--tomato-accent);transform:rotate(180deg)}._9lHw_W_createDialog{width:min(480px,100%)}._9lHw_W_dialogBody{flex-direction:column;gap:12px;display:flex}._9lHw_W_dialogBody>span{color:var(--tomato-accent,#007aff);font-variant-numeric:tabular-nums;font-size:12px;font-weight:600}._9lHw_W_dialogBody code{color:var(--dsw-alias-label-secondary,#6e6e73);overflow-wrap:anywhere;font-family:ui-monospace,SF Mono,Menlo,Monaco,Consolas,monospace;font-size:12px}._9lHw_W_workspaceTrigger{justify-content:space-between;width:100%;display:flex}._9lHw_W_error{border:.5px solid color-mix(in srgb, var(--dsw-alias-state-error-primary,#ff3b30) 24%, transparent);color:var(--dsw-alias-state-error-primary,#ff3b30);background:var(--dsw-alias-state-error-secondary,#ff3b301a);border-radius:12px;margin:12px 18px 0;padding:11px 14px;font-size:12.5px;line-height:1.5}._9lHw_W_notice{color:var(--dsw-alias-label-secondary,#6e6e73);align-items:center;margin:0;padding:8px 18px 0;font-size:11.5px;display:flex}._9lHw_W_board{z-index:1;scrollbar-width:thin;scrollbar-color:#8080883d transparent;flex:1;align-items:flex-start;gap:12px;padding:14px 16px 18px;display:flex;position:relative;overflow:auto}._9lHw_W_board::-webkit-scrollbar{width:6px;height:6px}._9lHw_W_board::-webkit-scrollbar-track{background:0 0}._9lHw_W_board::-webkit-scrollbar-thumb{background:#8080883d;border-radius:999px}._9lHw_W_board::-webkit-scrollbar-thumb:hover{background:#8080886b}._9lHw_W_lane{border:.5px solid var(--tb-hairline);background:var(--dsw-alias-bg-module-platform,#f0f0f4);width:300px;min-width:300px;max-height:100%;transition:transform .18s var(--tb-spring), opacity .18s var(--tb-spring), box-shadow .18s var(--tb-spring);border-radius:15px;flex-direction:column;display:flex}._9lHw_W_laneDragging{opacity:.5;transform:scale(.985)}._9lHw_W_laneDropBefore{box-shadow:-3px 0 0 var(--tomato-accent);transform:translate(8px)}._9lHw_W_laneDropAfter{box-shadow:3px 0 0 var(--tomato-accent);transform:translate(-8px)}._9lHw_W_laneHeader{cursor:grab;user-select:none;justify-content:space-between;align-items:center;padding:12px 13px 8px;display:flex}._9lHw_W_laneHeader:active{cursor:grabbing}._9lHw_W_laneTitleWrap{align-items:center;gap:8px;min-width:0;display:flex}._9lHw_W_laneStatusDot{border-radius:999px;flex:none;width:8px;height:8px}._9lHw_W_laneHeader h2{letter-spacing:-.01em;color:var(--dsw-alias-label-primary,#1d1d1f);margin:0;font-size:13px;font-weight:600}._9lHw_W_laneCount{text-align:center;min-width:22px;color:var(--dsw-alias-label-secondary,#6e6e73);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#76768024) 90%, transparent);font-variant-numeric:tabular-nums;border-radius:999px;padding:1.5px 7px;font-size:11px;font-weight:600}._9lHw_W_cards{scrollbar-width:thin;scrollbar-color:transparent transparent;padding:6px 10px 14px;overflow-y:auto}._9lHw_W_lane:hover ._9lHw_W_cards{scrollbar-color:#80808847 transparent}._9lHw_W_cards::-webkit-scrollbar{width:5px}._9lHw_W_cards::-webkit-scrollbar-track{background:0 0}._9lHw_W_cards::-webkit-scrollbar-thumb{background:0 0;border-radius:999px}._9lHw_W_lane:hover ._9lHw_W_cards::-webkit-scrollbar-thumb{background:#80808847}._9lHw_W_cards::-webkit-scrollbar-thumb:hover{background:#80808873}._9lHw_W_card{min-width:0;max-width:100%;color:inherit;background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 1px 2px #0000000a, 0 0 0 .5px var(--tb-hairline);text-align:left;transition:background .15s var(--tb-spring), box-shadow .15s var(--tb-spring), opacity .15s ease;cursor:pointer;border:0;border-radius:12px;flex-direction:column;gap:8px;margin-top:8px;padding:12px 13px;text-decoration:none;display:flex;position:relative}._9lHw_W_card:first-child{margin-top:0}._9lHw_W_card:hover{background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 4px 12px #00000012, 0 0 0 .5px color-mix(in srgb, var(--tomato-accent) 28%, var(--tb-hairline))}._9lHw_W_card:active{background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 96%, var(--dsw-alias-bg-overlay,#0000000a))}._9lHw_W_cardMuted{opacity:.42;filter:saturate(.2);box-shadow:0 0 0 .5px var(--tb-hairline)}._9lHw_W_cardMuted:hover{opacity:.65}._9lHw_W_card:focus-visible{box-shadow:0 0 0 2px var(--tomato-accent), 0 4px 12px #00000014;outline:none}._9lHw_W_card strong,._9lHw_W_key,._9lHw_W_meta{overflow-wrap:anywhere;word-break:normal;min-width:0}._9lHw_W_cardTopline{justify-content:space-between;align-items:center;gap:6px;min-width:0;display:flex}._9lHw_W_cardIdentity{align-items:center;gap:4px;min-width:0;display:flex}._9lHw_W_cardButtons{opacity:.48;align-items:center;gap:2px;transition:opacity .15s;display:inline-flex}._9lHw_W_card:hover ._9lHw_W_cardButtons,._9lHw_W_card:focus-within ._9lHw_W_cardButtons{opacity:1}._9lHw_W_cardIdentity ._9lHw_W_copyButton{width:22px;min-width:22px;height:22px;color:var(--dsw-alias-label-tertiary,#8e8e93);opacity:.55;border-radius:6px;flex:none;place-items:center;padding:0;display:inline-grid}._9lHw_W_card:hover ._9lHw_W_copyButton,._9lHw_W_copyButton:focus-visible{opacity:1}._9lHw_W_cardIdentity ._9lHw_W_copyButton:hover{color:var(--tomato-accent);background:var(--tomato-accent-soft)}._9lHw_W_muteButton{width:24px;min-width:24px;height:24px;min-height:24px;color:var(--dsw-alias-label-tertiary,#8e8e93);border-radius:7px;flex:none;place-items:center;padding:0;display:inline-grid}._9lHw_W_muteButton[aria-pressed=true]{color:var(--tomato-accent)}._9lHw_W_cardTitle{color:var(--dsw-alias-label-primary,#1d1d1f);font-size:13px;font-weight:500;line-height:1.5}._9lHw_W_key{color:var(--dsw-alias-label-tertiary,#8e8e93);font-variant-numeric:tabular-nums;font-family:ui-monospace,SF Mono,Menlo,Monaco,Consolas,monospace;font-size:11px;font-weight:500}._9lHw_W_cardFooter{flex-direction:column;gap:6px;padding-top:1px;display:flex}._9lHw_W_cardMeta{flex-wrap:wrap;align-items:center;gap:5px;min-width:0;display:flex}._9lHw_W_cardCreator{color:var(--dsw-alias-label-tertiary,#8e8e93);white-space:nowrap;align-items:center;gap:5px;font-size:11px;display:inline-flex}._9lHw_W_creatorDot{width:16px;height:16px;color:var(--dsw-alias-label-secondary,#6e6e73);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#76768024) 90%, transparent);border-radius:999px;place-items:center;font-size:9.5px;font-style:normal;font-weight:600;display:inline-grid}._9lHw_W_emptyState{color:var(--dsw-alias-label-tertiary,#8e8e93);flex-direction:column;align-items:center;gap:10px;margin:auto;padding:40px 24px;font-size:13px;display:flex}._9lHw_W_emptyState p{margin:0}._9lHw_W_spinner{border:2px solid color-mix(in srgb, var(--tomato-accent) 18%, transparent);border-top-color:var(--tomato-accent);border-radius:50%;width:22px;height:22px;animation:.75s linear infinite _9lHw_W_tb-spin}@keyframes _9lHw_W_tb-spin{to{transform:rotate(360deg)}}._9lHw_W_empty{color:var(--dsw-alias-label-tertiary,#8e8e93);margin:auto;font-size:13px}._9lHw_W_tabPanel{flex:1;min-width:0;min-height:0;display:flex;overflow:hidden}._9lHw_W_tabPanel[hidden]{display:none}@media (width<=960px){._9lHw_W_header{flex-wrap:wrap;justify-content:space-between;display:flex}._9lHw_W_searchField{width:176px}}@media (width<=720px){._9lHw_W_shell{flex-direction:column}._9lHw_W_sidebar{display:none}._9lHw_W_compactNav{display:flex}._9lHw_W_topbar{padding:10px 14px}._9lHw_W_searchField{width:150px}._9lHw_W_filterLabel{display:none}}@media (prefers-reduced-motion:reduce){._9lHw_W_lane,._9lHw_W_card,._9lHw_W_pageTabs button,._9lHw_W_navItem{transition:none}}";
		const tagId$4 = "@stephen1620/dsh-tomato-board/tomato-board.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$4) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@stephen1620/dsh-tomato-board";
			tag.dataset.pluginCss = tagId$4;
			tag.textContent = css$4;
			document.head.appendChild(tag);
		}
		var tomato_board_module_css_default = {
			"actions": "_9lHw_W_actions",
			"activeChip": "_9lHw_W_activeChip",
			"activeFilterBar": "_9lHw_W_activeFilterBar",
			"assigneeDropdown": "_9lHw_W_assigneeDropdown",
			"assigneeFilter": "_9lHw_W_assigneeFilter",
			"assigneePicker": "_9lHw_W_assigneePicker",
			"assigneeTrigger": "_9lHw_W_assigneeTrigger",
			"board": "_9lHw_W_board",
			"boardSubbar": "_9lHw_W_boardSubbar",
			"boardSubbarSummary": "_9lHw_W_boardSubbarSummary",
			"brand": "_9lHw_W_brand",
			"brandMark": "_9lHw_W_brandMark",
			"brandMarkSmall": "_9lHw_W_brandMarkSmall",
			"brandSub": "_9lHw_W_brandSub",
			"brandText": "_9lHw_W_brandText",
			"brandTitle": "_9lHw_W_brandTitle",
			"card": "_9lHw_W_card",
			"cardButtons": "_9lHw_W_cardButtons",
			"cardCreator": "_9lHw_W_cardCreator",
			"cardFooter": "_9lHw_W_cardFooter",
			"cardIdentity": "_9lHw_W_cardIdentity",
			"cardMeta": "_9lHw_W_cardMeta",
			"cardMuted": "_9lHw_W_cardMuted",
			"cardTitle": "_9lHw_W_cardTitle",
			"cardTopline": "_9lHw_W_cardTopline",
			"cards": "_9lHw_W_cards",
			"compactNav": "_9lHw_W_compactNav",
			"compactTab": "_9lHw_W_compactTab",
			"compactTabActive": "_9lHw_W_compactTabActive",
			"copyButton": "_9lHw_W_copyButton",
			"createDialog": "_9lHw_W_createDialog",
			"creatorDot": "_9lHw_W_creatorDot",
			"dialogBody": "_9lHw_W_dialogBody",
			"empty": "_9lHw_W_empty",
			"emptyState": "_9lHw_W_emptyState",
			"error": "_9lHw_W_error",
			"filterBadge": "_9lHw_W_filterBadge",
			"filterLabel": "_9lHw_W_filterLabel",
			"filterMenu": "_9lHw_W_filterMenu",
			"filterPopover": "_9lHw_W_filterPopover",
			"filterRow": "_9lHw_W_filterRow",
			"filterTriggerActive": "_9lHw_W_filterTriggerActive",
			"footerAssignee": "_9lHw_W_footerAssignee",
			"footerRow": "_9lHw_W_footerRow",
			"header": "_9lHw_W_header",
			"headerBrand": "_9lHw_W_headerBrand",
			"headerIconButton": "_9lHw_W_headerIconButton",
			"kbd": "_9lHw_W_kbd",
			"key": "_9lHw_W_key",
			"lane": "_9lHw_W_lane",
			"laneCount": "_9lHw_W_laneCount",
			"laneDragging": "_9lHw_W_laneDragging",
			"laneDropAfter": "_9lHw_W_laneDropAfter",
			"laneDropBefore": "_9lHw_W_laneDropBefore",
			"laneHeader": "_9lHw_W_laneHeader",
			"laneStatusDot": "_9lHw_W_laneStatusDot",
			"laneTitleWrap": "_9lHw_W_laneTitleWrap",
			"main": "_9lHw_W_main",
			"meta": "_9lHw_W_meta",
			"muteButton": "_9lHw_W_muteButton",
			"navBadge": "_9lHw_W_navBadge",
			"navIcon": "_9lHw_W_navIcon",
			"navItem": "_9lHw_W_navItem",
			"navItemActive": "_9lHw_W_navItemActive",
			"navList": "_9lHw_W_navList",
			"notice": "_9lHw_W_notice",
			"pageTabs": "_9lHw_W_pageTabs",
			"resetFilterBtn": "_9lHw_W_resetFilterBtn",
			"searchClear": "_9lHw_W_searchClear",
			"searchField": "_9lHw_W_searchField",
			"searchIcon": "_9lHw_W_searchIcon",
			"segIcon": "_9lHw_W_segIcon",
			"shell": "_9lHw_W_shell",
			"sidebar": "_9lHw_W_sidebar",
			"sidebarFooter": "_9lHw_W_sidebarFooter",
			"spinner": "_9lHw_W_spinner",
			"statusDot": "_9lHw_W_statusDot",
			"statusDotPulse": "_9lHw_W_statusDotPulse",
			"statusDotWarn": "_9lHw_W_statusDotWarn",
			"tabPanel": "_9lHw_W_tabPanel",
			"tb-pulse": "_9lHw_W_tb-pulse",
			"tb-spin": "_9lHw_W_tb-spin",
			"teamTabPanel": "_9lHw_W_teamTabPanel",
			"titleRow": "_9lHw_W_titleRow",
			"tomatoIcon": "_9lHw_W_tomatoIcon",
			"topbar": "_9lHw_W_topbar",
			"topbarAction": "_9lHw_W_topbarAction",
			"topbarSub": "_9lHw_W_topbarSub",
			"topbarTitleWrap": "_9lHw_W_topbarTitleWrap",
			"transitionAction": "_9lHw_W_transitionAction",
			"transitionCaption": "_9lHw_W_transitionCaption",
			"transitionChevron": "_9lHw_W_transitionChevron",
			"transitionDivider": "_9lHw_W_transitionDivider",
			"transitionTrigger": "_9lHw_W_transitionTrigger",
			"workbench": "_9lHw_W_workbench",
			"workspaceChevron": "_9lHw_W_workspaceChevron",
			"workspaceSelect": "_9lHw_W_workspaceSelect",
			"workspaceTrigger": "_9lHw_W_workspaceTrigger"
		};
		//#endregion
		//#region \0dsh-css:/Users/gengfeng/dsh-tomato-board/plugins/tomato-board/src/client/pr-assistant.module.css.mjs
		const css$3 = ".PKlHwG_workbench{--pr-accent:var(--dsw-alias-state-business-primary,#007aff);--pr-hairline:color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 88%, transparent);--pr-glass:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 78%, transparent);--pr-shadow-card:0 1px 2px #0000000b, 0 0 0 .5px var(--pr-hairline);--pr-spring:cubic-bezier(.22, 1, .36, 1);width:100%;min-width:0;min-height:0;color:var(--dsw-alias-label-primary,#1d1d1f);font-family:-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"SF Pro Display\", \"PingFang SC\", \"Helvetica Neue\", var(--dsw-font-family,sans-serif);background:0 0;flex-direction:column;flex:1;font-size:12.5px;line-height:1.5;display:flex;position:relative;overflow:hidden}.PKlHwG_scrollArea{flex:1;min-height:0;overflow:hidden}.PKlHwG_header{z-index:5;box-sizing:border-box;scrollbar-width:thin;background:0 0;border-bottom:0;flex-wrap:nowrap;flex:none;justify-content:space-between;align-items:center;gap:12px;min-height:44px;padding:9px 20px 6px;display:flex;position:sticky;top:0;overflow-x:auto}.PKlHwG_eyebrow{color:var(--pr-accent);letter-spacing:.16em;font:700 9px/1.2 ui-monospace,SF Mono,SFMono-Regular,monospace;display:none}.PKlHwG_headerIdentity{flex:1 0 180px;align-items:center;gap:12px;min-width:180px;display:flex}.PKlHwG_titleRow{flex:none;align-items:center;gap:8px;margin-top:0;display:flex}.PKlHwG_header h1{letter-spacing:-.015em;white-space:nowrap;margin:0;font-size:14px;font-weight:600;line-height:20px}.PKlHwG_titleBack{border:.5px solid var(--pr-hairline);width:28px;height:28px;color:var(--dsw-alias-label-secondary,#6e6e73);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);cursor:pointer;border-radius:8px;padding:0;font-size:16px}.PKlHwG_titleBack:hover{color:var(--pr-accent)}.PKlHwG_header p{color:var(--dsw-alias-label-secondary,#6e6e73);margin:0;font-size:11.5px;line-height:14px}.PKlHwG_headerIdentity p{text-overflow:ellipsis;white-space:nowrap;min-width:0;max-width:320px;overflow:hidden}.PKlHwG_actions{flex-wrap:nowrap;flex:none;justify-content:flex-end;align-items:center;gap:8px;min-width:0;max-width:none;display:flex}.PKlHwG_actions button{border:.5px solid var(--pr-hairline);width:auto;height:29px;min-height:29px;color:inherit;background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);cursor:pointer;white-space:nowrap;box-sizing:border-box;transition:background .18s var(--pr-spring), border-color .18s var(--pr-spring), transform .12s var(--pr-spring);border-radius:9px;flex:none;padding:0 12px;font-size:12px;font-weight:500;line-height:18px;box-shadow:0 1px 2px #00000008}.PKlHwG_actions button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,#7676801f)}.PKlHwG_actions button:disabled{opacity:.45;cursor:wait}.PKlHwG_search{box-sizing:border-box;border:.5px solid var(--pr-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#7676801a) 55%, var(--dsw-alias-bg-layer-1,#fff));width:210px;min-width:110px;height:29px;min-height:29px;transition:border-color .18s var(--pr-spring), box-shadow .18s var(--pr-spring);border-radius:9px;flex:0 210px;align-items:center;gap:7px;padding:0 10px;display:flex}.PKlHwG_search:focus-within{border-color:var(--pr-accent);background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 0 0 3px color-mix(in srgb, var(--pr-accent) 14%, transparent)}.PKlHwG_search input{width:100%;min-width:0;color:inherit;font:inherit;background:0 0;border:0;outline:0}.PKlHwG_repositoryView{flex-direction:column;height:100%;min-height:0;display:flex}.PKlHwG_grid{box-sizing:border-box;overscroll-behavior-inline:contain;scroll-snap-type:x proximity;scrollbar-color:color-mix(in srgb, var(--dsw-alias-label-tertiary,#8e8e93) 45%, transparent) transparent;scrollbar-gutter:stable;scrollbar-width:thin;flex:1;grid-auto-columns:minmax(360px,1fr);grid-auto-flow:column;gap:14px;height:auto;min-height:0;padding:16px 20px;scroll-padding-inline:20px;display:grid;overflow:auto hidden}.PKlHwG_grid:focus-visible{outline:2px solid color-mix(in srgb, var(--pr-accent) 70%, transparent);outline-offset:-2px}.PKlHwG_grid::-webkit-scrollbar{height:10px}.PKlHwG_grid::-webkit-scrollbar-track{background:0 0}.PKlHwG_grid::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:color-mix(in srgb, var(--dsw-alias-label-tertiary,#8e8e93) 45%, transparent);border:3px solid #0000;border-radius:999px}.PKlHwG_grid::-webkit-scrollbar-thumb:hover{background-color:var(--pr-accent)}.PKlHwG_repo{background:var(--dsw-alias-bg-layer-1,#fff);min-width:0;height:100%;min-height:0;box-shadow:var(--pr-shadow-card);scroll-snap-align:start;border:0;border-radius:16px;flex-direction:column;display:flex;overflow:hidden}.PKlHwG_repositoryNavigation{box-sizing:border-box;border-top:.5px solid var(--pr-hairline);background:var(--dsw-alias-bg-layer-1,#fff);flex:none;align-items:center;gap:18px;min-height:46px;padding:7px 20px;display:flex}.PKlHwG_repositoryPosition{min-width:max-content;color:var(--dsw-alias-label-tertiary,#8e8e93);align-items:baseline;gap:12px;font-size:11px;display:flex}.PKlHwG_repositoryPosition strong{color:var(--dsw-alias-label-secondary,#6e6e73);font-variant-numeric:tabular-nums;font:600 11.5px/1 ui-monospace,SF Mono,SFMono-Regular,monospace}.PKlHwG_repositoryScrollProgress{background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#76768024) 90%, transparent);border-radius:999px;flex:1;height:3.5px;overflow:hidden}.PKlHwG_repositoryScrollProgress>span{border-radius:inherit;background:var(--pr-accent);transform-origin:0;width:100%;height:100%;transition:transform .14s ease-out;display:block}.PKlHwG_repositoryScrollActions{align-items:center;gap:6px;display:flex}.PKlHwG_repositoryScrollActions button{border:.5px solid var(--pr-hairline);width:28px;height:28px;color:var(--dsw-alias-label-secondary,#6e6e73);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);cursor:pointer;border-radius:8px;place-items:center;padding:0;display:grid}.PKlHwG_repositoryScrollActions button:hover:not(:disabled){border-color:color-mix(in srgb, var(--pr-accent) 40%, var(--pr-hairline));color:var(--pr-accent);background:color-mix(in srgb, var(--pr-accent) 8%, transparent)}.PKlHwG_repositoryScrollActions button:disabled{opacity:.35;cursor:default}.PKlHwG_repositoryScrollActions svg{fill:none;stroke:currentColor;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round;width:15px;height:15px}.PKlHwG_repoIdentity{align-items:center;gap:9px;min-width:0;display:flex}.PKlHwG_repoTools{flex:none;align-items:center;gap:10px;display:flex}.PKlHwG_hideRepo{color:var(--dsw-alias-label-secondary,#6e6e73);cursor:pointer;background:0 0;border:0;padding:0;font:500 11px/16px inherit}.PKlHwG_hideRepo:hover{color:var(--dsw-alias-state-error-primary,#ff3b30)}.PKlHwG_repoHeader{z-index:1;border-bottom:.5px solid var(--pr-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 92%, transparent);flex:none;justify-content:space-between;align-items:center;gap:14px;min-height:52px;padding:10px 15px;display:flex;position:relative}.PKlHwG_provider{color:var(--pr-accent);letter-spacing:.1em;text-transform:uppercase;background:color-mix(in srgb, var(--pr-accent) 10%, transparent);border-radius:5px;flex:none;padding:3px 6px;font:700 9px/1 ui-monospace,SF Mono,SFMono-Regular,monospace}.PKlHwG_repo h2{letter-spacing:-.015em;text-overflow:ellipsis;white-space:nowrap;min-width:0;margin:0;font-size:13.5px;font-weight:600;overflow:hidden}.PKlHwG_count,.PKlHwG_countActive{border:.5px solid var(--pr-hairline);font-variant-numeric:tabular-nums;border-radius:999px;place-items:center;min-width:max-content;height:22px;padding:0 8px;font:600 11.5px/1 ui-monospace,SF Mono,SFMono-Regular,monospace;display:grid}.PKlHwG_count{color:var(--dsw-alias-label-tertiary,#8e8e93);background:0 0}.PKlHwG_countActive{color:var(--pr-accent);border-color:color-mix(in srgb, var(--pr-accent) 32%, transparent);background:color-mix(in srgb, var(--pr-accent) 10%, transparent)}.PKlHwG_prList{overscroll-behavior:contain;scrollbar-gutter:stable;flex:1;min-height:0;margin:0;padding:0;list-style:none;overflow-y:auto}.PKlHwG_prList li+li{border-top:.5px solid color-mix(in srgb, var(--pr-hairline) 80%, transparent)}.PKlHwG_prRow{align-items:stretch;transition:background .14s;display:flex}.PKlHwG_prMain{min-width:0;color:inherit;text-align:left;cursor:pointer;background:0 0;border:0;flex:1;grid-template-columns:auto minmax(0,1fr) auto;gap:5px 9px;padding:12px 10px 12px 15px;display:grid}.PKlHwG_prRow:hover{background:var(--dsw-alias-interactive-bg-hover,#76768014)}.PKlHwG_prNumber{color:var(--pr-accent);font-variant-numeric:tabular-nums;font:600 11px/18px ui-monospace,SF Mono,SFMono-Regular,monospace}.PKlHwG_prTitle{text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:550;line-height:18px;overflow:hidden}.PKlHwG_branches,.PKlHwG_meta{min-width:0;color:var(--dsw-alias-label-secondary,#6e6e73);grid-column:2/-1;font-size:10.5px}.PKlHwG_branches{flex-wrap:wrap;align-items:center;gap:5px;display:flex}.PKlHwG_sourceBranch,.PKlHwG_targetBranch{border:.5px solid;border-radius:999px;align-items:center;gap:4px;min-width:0;max-width:100%;padding:1.5px 7px;display:inline-flex}.PKlHwG_sourceBranch{color:var(--apple-pr-src,#5856d6);border-color:color-mix(in srgb, var(--apple-pr-src,#5856d6) 32%, transparent);background:color-mix(in srgb, var(--apple-pr-src,#5856d6) 11%, transparent)}.PKlHwG_targetBranch{color:var(--apple-pr-dst,#1f9a44);border-color:color-mix(in srgb, var(--apple-pr-dst,#34c759) 34%, transparent);background:color-mix(in srgb, var(--apple-pr-dst,#34c759) 12%, transparent)}.PKlHwG_branchArrow{color:var(--dsw-alias-label-tertiary,#8e8e93);flex:none}.PKlHwG_branches b{flex:none;font-size:9px;font-weight:650}.PKlHwG_branches code{min-width:0;color:inherit;text-overflow:ellipsis;white-space:nowrap;font:10px/14px ui-monospace,SF Mono,SFMono-Regular,monospace;overflow:hidden}.PKlHwG_draft,.PKlHwG_conflictTag,.PKlHwG_unknownTag{border:.5px solid var(--pr-hairline);color:var(--dsw-alias-label-secondary,#6e6e73);border-radius:999px;align-self:center;padding:1.5px 7px;font-size:9.5px;font-weight:600}.PKlHwG_conflictTag{color:#ff3b30;background:#ff3b301a;border-color:#ff3b3059}.PKlHwG_unknownTag{color:var(--dsw-alias-label-tertiary,#8e8e93)}.PKlHwG_externalLink{width:44px;color:var(--dsw-alias-label-secondary,#6e6e73);cursor:pointer;background:0 0;border:.5px solid #0000;border-radius:8px;place-items:center;margin:8px 8px 8px 0;display:grid}.PKlHwG_externalLink:hover{border-color:var(--pr-hairline);color:var(--pr-accent);background:color-mix(in srgb, var(--pr-accent) 8%, transparent)}.PKlHwG_externalLink svg{fill:none;stroke:currentColor;stroke-width:1.5px;stroke-linecap:round;stroke-linejoin:round;width:15px;height:15px}.PKlHwG_empty{min-height:132px;color:var(--dsw-alias-label-secondary,#6e6e73);flex-direction:column;flex:1;justify-content:center;align-items:center;display:flex}.PKlHwG_empty>span{color:#34c759;background:#34c7591a;border:1.5px solid #34c759;border-radius:50%;place-items:center;width:30px;height:30px;display:grid}.PKlHwG_empty p{color:var(--dsw-alias-label-primary,#1d1d1f);margin:8px 0 2px;font-size:13px;font-weight:500}.PKlHwG_empty small{font-size:11px}.PKlHwG_detail{gap:14px;width:min(1080px,100% - 40px);height:100%;margin:0 auto;padding:20px 0 40px;display:grid;overflow-y:auto}.PKlHwG_backToList{border:.5px solid var(--pr-hairline);width:max-content;min-height:32px;color:var(--dsw-alias-label-secondary,#6e6e73);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);cursor:pointer;border-radius:9px;padding:0 12px}.PKlHwG_backToList:hover{color:var(--pr-accent)}.PKlHwG_detailState{min-height:240px;color:var(--dsw-alias-label-secondary,#6e6e73);place-items:center;display:grid}.PKlHwG_detailHero,.PKlHwG_detailStats,.PKlHwG_description,.PKlHwG_files,.PKlHwG_commits,.PKlHwG_commitView,.PKlHwG_reviewResult,.PKlHwG_reviewPending,.PKlHwG_conflictResult{background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:var(--pr-shadow-card);border:0;border-radius:16px}.PKlHwG_detailHero{justify-content:space-between;align-items:flex-start;gap:24px;padding:22px;display:flex}.PKlHwG_detailHero>div>span{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:11.5px}.PKlHwG_detailHero h2{letter-spacing:-.028em;max-width:760px;margin:7px 0 14px;font-size:21px;font-weight:650;line-height:1.32}.PKlHwG_detailHero code{color:var(--dsw-alias-label-secondary,#6e6e73);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#7676801a) 65%, transparent);border-radius:7px;padding:5px 9px;font-family:ui-monospace,SF Mono,monospace;font-size:11px}.PKlHwG_detailHero button{border:.5px solid var(--pr-hairline);min-width:max-content;min-height:34px;color:var(--pr-accent);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 90%, transparent);cursor:pointer;border-radius:9px;padding:0 13px;font-weight:550}.PKlHwG_detailStats{grid-template-columns:repeat(5,1fr);display:grid;overflow:hidden}.PKlHwG_detailStats div{border-right:.5px solid var(--pr-hairline);flex-direction:column;justify-content:center;min-height:84px;padding:16px;display:flex}.PKlHwG_detailStats div:last-child{border:0}.PKlHwG_detailStats strong{font-variant-numeric:tabular-nums;letter-spacing:-.02em;font:650 19px/1.2 -apple-system,BlinkMacSystemFont,SF Pro Display,sans-serif}.PKlHwG_detailStats span{color:var(--dsw-alias-label-secondary,#6e6e73);margin-top:6px;font-size:11px}.PKlHwG_addition,.PKlHwG_clean{color:#248a3d}.PKlHwG_deletion,.PKlHwG_conflict{color:#ff3b30}.PKlHwG_unknown{color:var(--dsw-alias-label-secondary,#6e6e73)}.PKlHwG_description{padding:18px 20px}.PKlHwG_description h3,.PKlHwG_files h3{margin:0 0 12px;font-size:13.5px;font-weight:600}.PKlHwG_description p{color:var(--dsw-alias-label-secondary,#6e6e73);white-space:pre-wrap;margin:0;font-size:12.5px;line-height:1.7}.PKlHwG_files{min-width:0;padding:18px 20px}.PKlHwG_files h3 span{color:var(--dsw-alias-label-secondary,#6e6e73);font-weight:400}.PKlHwG_files ol{margin:0;padding:0;list-style:none}.PKlHwG_files li{border-top:.5px solid color-mix(in srgb, var(--pr-hairline) 85%, transparent)}.PKlHwG_files details{min-width:0}.PKlHwG_files summary{cursor:pointer;grid-template-columns:14px 22px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:42px;list-style:none;display:grid}.PKlHwG_files summary::-webkit-details-marker{display:none}.PKlHwG_files summary:before{content:none}.PKlHwG_fileStatus{color:var(--dsw-alias-label-secondary,#6e6e73);font:700 10px/1 ui-monospace,SF Mono,monospace}.PKlHwG_files code{text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,SF Mono,monospace;font-size:11.5px;overflow:hidden}.PKlHwG_fileCounts{gap:8px;font:600 10.5px/1 ui-monospace,SF Mono,monospace;display:flex}.PKlHwG_fileCounts i{color:#248a3d;font-style:normal}.PKlHwG_fileCounts b{color:#ff3b30}.PKlHwG_diffBlock{border:.5px solid var(--pr-hairline);max-height:520px;color:var(--dsw-alias-label-secondary,#6e6e73);background:var(--dsw-alias-bg-base,#f5f5f7);tab-size:2;border-radius:10px;margin:0 0 12px 30px;padding:12px 0;font:10.5px/1.58 ui-monospace,SF Mono,SFMono-Regular,monospace;overflow:auto}.PKlHwG_diffBlock span{min-width:max-content;padding:0 12px;display:block}.PKlHwG_diffAdd{color:var(--apple-diff-add-fg,#1f7a38);background:var(--apple-diff-add-bg,#34c7591c)}.PKlHwG_diffDelete{color:var(--apple-diff-del-fg,#c42b23);background:var(--apple-diff-del-bg,#ff3b301a)}.PKlHwG_diffHunk{color:var(--pr-accent)}.PKlHwG_diffUnavailable{border:1px dashed var(--pr-hairline);color:var(--dsw-alias-label-tertiary,#8e8e93);border-radius:10px;margin:0 0 12px 30px;padding:12px;font-size:11.5px}.PKlHwG_detailActions{align-items:center;gap:8px;min-width:max-content;display:flex}.PKlHwG_detailHero .PKlHwG_reviewButton{color:#fff;background:var(--pr-accent);box-shadow:0 2px 8px color-mix(in srgb, var(--pr-accent) 28%, transparent);border-color:#0000;font-weight:600}.PKlHwG_detailHero .PKlHwG_reviewButton:hover{filter:brightness(1.06)}.PKlHwG_detailHero .PKlHwG_docButton{border-color:color-mix(in srgb, var(--pr-accent) 32%, transparent);color:var(--pr-accent);background:color-mix(in srgb, var(--pr-accent) 10%, transparent);font-weight:600}.PKlHwG_detailHero .PKlHwG_docButton:hover{background:color-mix(in srgb, var(--pr-accent) 16%, transparent)}.PKlHwG_detailHero .PKlHwG_conflictButton{color:#fff;background:#ff3b30;border-color:#0000;font-weight:600}.PKlHwG_modalBackdrop{z-index:1000;-webkit-backdrop-filter:blur(4px);background:#00000047;place-items:center;padding:20px;display:grid;position:fixed;inset:0}.PKlHwG_reviewDialog,.PKlHwG_restoreDialog{border:.5px solid var(--pr-hairline);color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-bg-layer-2,#fff);border-radius:18px;padding:24px;box-shadow:0 22px 54px #0000002e,0 2px 8px #0000000f}.PKlHwG_reviewDialog{width:min(480px,100%)}.PKlHwG_reviewDialog h2,.PKlHwG_restoreDialog h2{letter-spacing:-.025em;margin:5px 0 6px;font-size:19px;font-weight:650}.PKlHwG_reviewDialog>p{color:var(--dsw-alias-label-secondary,#6e6e73);margin:0 0 20px;font-size:12.5px;line-height:1.6}.PKlHwG_modelField{gap:7px;display:grid}.PKlHwG_modelField>span{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:11.5px;font-weight:500}.PKlHwG_modelField select{border:.5px solid var(--pr-hairline);width:100%;height:38px;color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-bg-base,#f5f5f7);font:inherit;border-radius:10px;outline:0;padding:0 11px}.PKlHwG_modelField select:focus{border-color:var(--pr-accent);box-shadow:0 0 0 3px color-mix(in srgb, var(--pr-accent) 16%, transparent)}.PKlHwG_modelHint{min-height:18px;color:var(--dsw-alias-label-tertiary,#8e8e93);margin-top:7px;font-size:11px}.PKlHwG_reviewError{color:#ff3b30;background:#ff3b3014;border:.5px solid #ff3b304d;border-radius:9px;margin:0 0 14px;padding:9px 12px;font-size:11.5px}.PKlHwG_reviewDialog footer,.PKlHwG_restoreDialog footer{justify-content:flex-end;gap:8px;margin-top:20px;display:flex}.PKlHwG_reviewDialog footer button,.PKlHwG_restoreDialog footer button{border:.5px solid var(--pr-hairline);min-height:34px;color:var(--dsw-alias-label-primary,#1d1d1f);cursor:pointer;background:0 0;border-radius:9px;padding:0 14px;font-weight:500}.PKlHwG_reviewDialog footer button:last-child,.PKlHwG_restoreDialog footer button:last-child{color:#fff;background:var(--pr-accent);border-color:#0000;font-weight:600}.PKlHwG_reviewDialog footer button:disabled,.PKlHwG_restoreDialog footer button:disabled{cursor:not-allowed;opacity:.45}.PKlHwG_restoreDialog{flex-direction:column;width:min(500px,100%);max-height:min(620px,100vh - 40px);display:flex}.PKlHwG_restoreDialog>p{color:var(--dsw-alias-label-secondary,#6e6e73);margin:0 0 14px;font-size:12px}.PKlHwG_restoreDialog ol{border:.5px solid var(--pr-hairline);border-radius:12px;min-height:0;margin:0;padding:0;list-style:none;overflow:auto}.PKlHwG_restoreDialog li+li{border-top:.5px solid var(--pr-hairline)}.PKlHwG_restoreDialog label{cursor:pointer;align-items:center;gap:11px;min-height:54px;padding:8px 12px;display:flex}.PKlHwG_restoreDialog label:hover{background:var(--dsw-alias-interactive-bg-hover,#76768014)}.PKlHwG_restoreDialog label>span{flex-direction:column;gap:3px;min-width:0;display:flex}.PKlHwG_restoreDialog strong{text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;overflow:hidden}.PKlHwG_restoreDialog small{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:10.5px}.PKlHwG_error{color:#ff3b30;flex-direction:column;justify-content:center;gap:5px;min-height:100px;padding:18px;display:flex}.PKlHwG_error span{color:var(--dsw-alias-label-secondary,#6e6e73);overflow-wrap:anywhere;font-size:11.5px}.PKlHwG_notice{color:var(--dsw-alias-label-secondary,#6e6e73);margin:0;padding:8px 18px;font-size:11px}.PKlHwG_noResults{color:var(--dsw-alias-label-secondary,#6e6e73);text-align:center;grid-column:1/-1;padding:80px}.PKlHwG_reviewResult{border:.5px solid color-mix(in srgb, var(--pr-accent) 26%, transparent);min-width:0;padding:18px 20px 20px}.PKlHwG_reviewResult>header{justify-content:space-between;align-items:center;gap:16px;display:flex}.PKlHwG_reviewResultActions{align-items:center;gap:8px;display:flex}.PKlHwG_reviewResultActions button:disabled{opacity:.5;cursor:wait}.PKlHwG_commentSuccess,.PKlHwG_conflictSuccess{color:#248a3d;background:#34c7591a;border:.5px solid #34c75959;border-radius:9px;margin-top:12px;padding:9px 12px;font-size:11.5px}.PKlHwG_reviewResult h3,.PKlHwG_conflictResult h3{margin:4px 0 0;font-size:15px;font-weight:600}.PKlHwG_reviewResult button,.PKlHwG_reviewPending button,.PKlHwG_conflictResult button{border:.5px solid var(--pr-hairline);min-height:32px;color:var(--pr-accent);cursor:pointer;background:0 0;border-radius:8px;padding:0 11px;font-weight:500}.PKlHwG_reviewResult>pre{border:.5px solid var(--pr-hairline);max-height:640px;color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-bg-base,#f5f5f7);white-space:pre-wrap;overflow-wrap:anywhere;border-radius:12px;margin:14px 0 0;padding:16px;font:12.5px/1.7 inherit;overflow:auto}.PKlHwG_reviewPending{align-items:center;gap:12px;padding:16px 20px;display:flex}.PKlHwG_reviewPending strong{flex:1;font-size:13px}.PKlHwG_disclosureIcon{width:14px;height:14px;color:var(--dsw-alias-label-tertiary,#8e8e93);transition:transform .16s var(--pr-spring);place-items:center;display:grid}.PKlHwG_disclosureIcon svg{fill:none;stroke:currentColor;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round;width:12px;height:12px}.PKlHwG_files details[open] .PKlHwG_disclosureIcon{transform:rotate(90deg)}.PKlHwG_commits{min-width:0;padding:18px 20px}.PKlHwG_commitsHeading{align-items:center;gap:6px;margin:0 0 10px;font-size:13.5px;font-weight:600;display:flex}.PKlHwG_commitsCount{border:.5px solid color-mix(in srgb, var(--pr-accent) 32%, transparent);min-width:24px;height:21px;color:var(--pr-accent);background:color-mix(in srgb, var(--pr-accent) 10%, transparent);cursor:pointer;border-radius:999px;justify-content:center;align-items:center;padding:0 7px;font:600 11px/1 ui-monospace,SF Mono,monospace;display:inline-flex}.PKlHwG_commitsCount:hover{background:color-mix(in srgb, var(--pr-accent) 16%, transparent)}.PKlHwG_commits ol{margin:0;padding:0;list-style:none}.PKlHwG_commits li{border-top:.5px solid color-mix(in srgb, var(--pr-hairline) 85%, transparent);grid-template-columns:64px minmax(0,1fr) 28px;align-items:center;gap:10px;min-height:48px;display:grid}.PKlHwG_commits li>code{color:var(--pr-accent);font:10.5px/1 ui-monospace,SF Mono,monospace}.PKlHwG_commits li>div{flex-direction:column;gap:3px;min-width:0;display:flex}.PKlHwG_commits strong{text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;font-weight:550;overflow:hidden}.PKlHwG_commits li span{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:10.5px}.PKlHwG_commits button{width:28px;height:28px;color:var(--dsw-alias-label-secondary,#6e6e73);cursor:pointer;background:0 0;border:.5px solid #0000;border-radius:7px;padding:0;font-size:13px}.PKlHwG_commits button:hover{border-color:var(--pr-hairline);color:var(--pr-accent)}.PKlHwG_commitView{min-width:0;padding:18px 20px}.PKlHwG_commitView h3{margin:0 0 10px;font-size:13.5px;font-weight:600}.PKlHwG_commitView h3 span{color:var(--dsw-alias-label-secondary,#6e6e73);font-weight:400}.PKlHwG_commitList{margin:0;padding:0;list-style:none}.PKlHwG_commitList li+li{border-top:.5px solid color-mix(in srgb, var(--pr-hairline) 85%, transparent)}.PKlHwG_commitRow{align-items:center;gap:8px;display:flex}.PKlHwG_commitMain{min-width:0;color:inherit;text-align:left;cursor:pointer;background:0 0;border:0;border-radius:8px;flex:1;grid-template-columns:14px minmax(0,1fr);align-items:center;gap:9px;padding:11px 6px;display:grid}.PKlHwG_commitMain:hover{background:var(--dsw-alias-interactive-bg-hover,#76768014)}.PKlHwG_commitMeta{flex-direction:column;gap:3px;min-width:0;display:flex}.PKlHwG_commitMain strong{text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;font-weight:550;overflow:hidden}.PKlHwG_commitMain span{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:10.5px}.PKlHwG_commitShaButton{min-height:26px;color:var(--pr-accent);cursor:pointer;font:inherit;background:0 0;border:.5px solid #0000;border-radius:7px;align-items:center;gap:5px;padding:0 8px;display:inline-flex}.PKlHwG_commitShaButton:hover{border-color:var(--pr-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#7676801a) 60%, transparent)}.PKlHwG_commitShaButton code{color:inherit;font:600 11px/1 ui-monospace,SF Mono,monospace}.PKlHwG_commitShaCopyHint{color:var(--dsw-alias-label-tertiary,#8e8e93);font-size:11px}.PKlHwG_commitShaButton[aria-pressed=true] .PKlHwG_commitShaCopyHint{color:#248a3d}.PKlHwG_commitExternal{width:28px;height:28px;color:var(--dsw-alias-label-secondary,#6e6e73);cursor:pointer;background:0 0;border:.5px solid #0000;border-radius:7px;padding:0;font-size:13px}.PKlHwG_commitExternal:hover{border-color:var(--pr-hairline);color:var(--pr-accent)}.PKlHwG_commitBody{padding:10px 12px 16px 34px}.PKlHwG_commitState{min-height:72px;color:var(--dsw-alias-label-secondary,#6e6e73);place-items:center;font-size:11.5px;display:grid}.PKlHwG_commitFiles{border:.5px solid var(--pr-hairline);background:var(--dsw-alias-bg-base,#f5f5f7);border-radius:11px;margin:6px 0 0;padding:0;list-style:none;overflow:hidden}.PKlHwG_commitFiles li+li{border-top:.5px solid color-mix(in srgb, var(--pr-hairline) 85%, transparent)}.PKlHwG_commitFiles summary{cursor:pointer;grid-template-columns:14px 22px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:42px;padding:0 14px;list-style:none;display:grid}.PKlHwG_commitFiles summary::-webkit-details-marker{display:none}.PKlHwG_commitFiles summary:before{content:none}.PKlHwG_commitFiles details[open] .PKlHwG_disclosureIcon{transform:rotate(90deg)}.PKlHwG_commitFiles .PKlHwG_diffBlock,.PKlHwG_commitFiles .PKlHwG_diffUnavailable{margin-left:14px;margin-right:14px}.PKlHwG_detailStats .PKlHwG_commitStat{border:0;border-right:.5px solid var(--pr-hairline);min-height:84px;color:inherit;text-align:left;cursor:pointer;background:0 0;flex-direction:column;justify-content:center;padding:16px;display:flex}.PKlHwG_detailStats .PKlHwG_commitStat:hover{background:var(--dsw-alias-interactive-bg-hover,#76768014)}.PKlHwG_detailStats .PKlHwG_commitStat:disabled{cursor:default;opacity:.65}.PKlHwG_detailStats .PKlHwG_commitStat strong{font-variant-numeric:tabular-nums;font:650 19px/1.2 -apple-system,BlinkMacSystemFont,SF Pro Display,sans-serif}.PKlHwG_detailStats .PKlHwG_commitStat span{color:var(--pr-accent);margin-top:6px;font-size:11px}.PKlHwG_conflictResult{border:.5px solid #ff3b3047;min-width:0;padding:18px 20px 20px}.PKlHwG_conflictResult>header{justify-content:space-between;align-items:center;gap:16px;display:flex}.PKlHwG_conflictResultActions{gap:8px;display:flex}.PKlHwG_conflictResult .PKlHwG_pushButton{color:#fff;background:#248a3d;border-color:#0000;font-weight:600}.PKlHwG_conflictFacts{flex-wrap:wrap;gap:8px;margin-top:14px;display:flex}.PKlHwG_conflictFacts>span{border:.5px solid var(--pr-hairline);color:var(--dsw-alias-label-secondary,#6e6e73);border-radius:8px;padding:6px 9px;font-size:10.5px}.PKlHwG_conflictFacts code{color:var(--dsw-alias-label-primary,#1d1d1f);font-family:ui-monospace,SF Mono,monospace}.PKlHwG_conflictChanges,.PKlHwG_conflictLogic{margin-top:16px}.PKlHwG_conflictChanges h4,.PKlHwG_conflictLogic h4{margin:0 0 8px;font-size:12.5px;font-weight:600}.PKlHwG_conflictChanges ol{margin:0;padding:0;list-style:none}.PKlHwG_conflictChanges li{border-top:.5px solid var(--pr-hairline);align-items:center;gap:9px;min-height:30px;display:flex}.PKlHwG_conflictChanges b{width:22px;color:var(--pr-accent);font:700 10px/1 ui-monospace,SF Mono,monospace}.PKlHwG_conflictChanges code{overflow-wrap:anywhere;font-family:ui-monospace,SF Mono,monospace;font-size:11px}.PKlHwG_conflictLogic pre{border:.5px solid var(--pr-hairline);background:var(--dsw-alias-bg-base,#f5f5f7);white-space:pre-wrap;overflow-wrap:anywhere;border-radius:10px;max-height:520px;margin:0;padding:14px;font:12px/1.65 inherit;overflow:auto}@media (width<=760px){.PKlHwG_header{flex-direction:column;align-items:flex-start}.PKlHwG_actions{width:100%}.PKlHwG_search{flex:1;min-width:0}.PKlHwG_grid{grid-auto-columns:100%;padding:12px;scroll-padding-inline:12px}.PKlHwG_repositoryNavigation{gap:12px;padding:7px 12px}.PKlHwG_repositoryPosition>span{display:none}.PKlHwG_detail{width:calc(100% - 24px)}.PKlHwG_detailHero{flex-direction:column}.PKlHwG_detailActions{flex-wrap:wrap;width:100%}.PKlHwG_detailStats{grid-template-columns:repeat(2,1fr)}.PKlHwG_detailStats div{border-bottom:.5px solid var(--pr-hairline)}}@media (prefers-reduced-motion:reduce){.PKlHwG_workbench *{scroll-behavior:auto!important;transition:none!important}}";
		const tagId$3 = "@stephen1620/dsh-tomato-board/pr-assistant.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@stephen1620/dsh-tomato-board";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
			document.head.appendChild(tag);
		}
		var pr_assistant_module_css_default = {
			"actions": "PKlHwG_actions",
			"addition": "PKlHwG_addition",
			"backToList": "PKlHwG_backToList",
			"branchArrow": "PKlHwG_branchArrow",
			"branches": "PKlHwG_branches",
			"clean": "PKlHwG_clean",
			"commentSuccess": "PKlHwG_commentSuccess",
			"commitBody": "PKlHwG_commitBody",
			"commitExternal": "PKlHwG_commitExternal",
			"commitFiles": "PKlHwG_commitFiles",
			"commitList": "PKlHwG_commitList",
			"commitMain": "PKlHwG_commitMain",
			"commitMeta": "PKlHwG_commitMeta",
			"commitRow": "PKlHwG_commitRow",
			"commitShaButton": "PKlHwG_commitShaButton",
			"commitShaCopyHint": "PKlHwG_commitShaCopyHint",
			"commitStat": "PKlHwG_commitStat",
			"commitState": "PKlHwG_commitState",
			"commitView": "PKlHwG_commitView",
			"commits": "PKlHwG_commits",
			"commitsCount": "PKlHwG_commitsCount",
			"commitsHeading": "PKlHwG_commitsHeading",
			"conflict": "PKlHwG_conflict",
			"conflictButton": "PKlHwG_conflictButton",
			"conflictChanges": "PKlHwG_conflictChanges",
			"conflictFacts": "PKlHwG_conflictFacts",
			"conflictLogic": "PKlHwG_conflictLogic",
			"conflictResult": "PKlHwG_conflictResult",
			"conflictResultActions": "PKlHwG_conflictResultActions",
			"conflictSuccess": "PKlHwG_conflictSuccess",
			"conflictTag": "PKlHwG_conflictTag",
			"count": "PKlHwG_count",
			"countActive": "PKlHwG_countActive",
			"deletion": "PKlHwG_deletion",
			"description": "PKlHwG_description",
			"detail": "PKlHwG_detail",
			"detailActions": "PKlHwG_detailActions",
			"detailHero": "PKlHwG_detailHero",
			"detailState": "PKlHwG_detailState",
			"detailStats": "PKlHwG_detailStats",
			"diffAdd": "PKlHwG_diffAdd",
			"diffBlock": "PKlHwG_diffBlock",
			"diffDelete": "PKlHwG_diffDelete",
			"diffHunk": "PKlHwG_diffHunk",
			"diffUnavailable": "PKlHwG_diffUnavailable",
			"disclosureIcon": "PKlHwG_disclosureIcon",
			"docButton": "PKlHwG_docButton",
			"draft": "PKlHwG_draft",
			"empty": "PKlHwG_empty",
			"error": "PKlHwG_error",
			"externalLink": "PKlHwG_externalLink",
			"eyebrow": "PKlHwG_eyebrow",
			"fileCounts": "PKlHwG_fileCounts",
			"fileStatus": "PKlHwG_fileStatus",
			"files": "PKlHwG_files",
			"grid": "PKlHwG_grid",
			"header": "PKlHwG_header",
			"headerIdentity": "PKlHwG_headerIdentity",
			"hideRepo": "PKlHwG_hideRepo",
			"meta": "PKlHwG_meta",
			"modalBackdrop": "PKlHwG_modalBackdrop",
			"modelField": "PKlHwG_modelField",
			"modelHint": "PKlHwG_modelHint",
			"noResults": "PKlHwG_noResults",
			"notice": "PKlHwG_notice",
			"prList": "PKlHwG_prList",
			"prMain": "PKlHwG_prMain",
			"prNumber": "PKlHwG_prNumber",
			"prRow": "PKlHwG_prRow",
			"prTitle": "PKlHwG_prTitle",
			"provider": "PKlHwG_provider",
			"pushButton": "PKlHwG_pushButton",
			"repo": "PKlHwG_repo",
			"repoHeader": "PKlHwG_repoHeader",
			"repoIdentity": "PKlHwG_repoIdentity",
			"repoTools": "PKlHwG_repoTools",
			"repositoryNavigation": "PKlHwG_repositoryNavigation",
			"repositoryPosition": "PKlHwG_repositoryPosition",
			"repositoryScrollActions": "PKlHwG_repositoryScrollActions",
			"repositoryScrollProgress": "PKlHwG_repositoryScrollProgress",
			"repositoryView": "PKlHwG_repositoryView",
			"restoreDialog": "PKlHwG_restoreDialog",
			"reviewButton": "PKlHwG_reviewButton",
			"reviewDialog": "PKlHwG_reviewDialog",
			"reviewError": "PKlHwG_reviewError",
			"reviewPending": "PKlHwG_reviewPending",
			"reviewResult": "PKlHwG_reviewResult",
			"reviewResultActions": "PKlHwG_reviewResultActions",
			"scrollArea": "PKlHwG_scrollArea",
			"search": "PKlHwG_search",
			"sourceBranch": "PKlHwG_sourceBranch",
			"targetBranch": "PKlHwG_targetBranch",
			"titleBack": "PKlHwG_titleBack",
			"titleRow": "PKlHwG_titleRow",
			"unknown": "PKlHwG_unknown",
			"unknownTag": "PKlHwG_unknownTag",
			"workbench": "PKlHwG_workbench"
		};
		//#endregion
		//#region src/client/view-cache.ts
		const prefix$1 = "taskboard.tomatoViews.v1:";
		function browserStorage$1() {
			try {
				return typeof window === "undefined" ? null : window.localStorage;
			} catch {
				return null;
			}
		}
		/** Restore only a validated successful snapshot; storage is always optional. */
		function readViewCache(key, validate, storage = browserStorage$1()) {
			try {
				const raw = storage?.getItem(prefix$1 + encodeURIComponent(key));
				if (!raw || raw.length > 1e7) return null;
				const value = JSON.parse(raw);
				return value?.version === 1 && Number.isFinite(value.updatedAt) && validate(value.data) ? value.data : null;
			} catch {
				return null;
			}
		}
		function writeViewCache(key, data, storage = browserStorage$1()) {
			try {
				const value = JSON.stringify({
					version: 1,
					updatedAt: Date.now(),
					data
				});
				if (value.length <= 1e7) storage?.setItem(prefix$1 + encodeURIComponent(key), value);
			} catch {}
		}
		//#endregion
		//#region src/client/PrAssistant.tsx
		function isPrOverview(value) {
			return Array.isArray(value) && value.length <= 2e3 && value.every((repo) => repo && typeof repo.workspaceId === "string" && typeof repo.workspaceTitle === "string" && typeof repo.localPath === "string" && Number.isFinite(repo.openCount) && Array.isArray(repo.pullRequests) && repo.pullRequests.length <= 5e3 && repo.pullRequests.every((pr) => pr && Number.isInteger(pr.number) && typeof pr.title === "string" && typeof pr.url === "string"));
		}
		const EMPTY_REVIEW_EVENTS = {
			entries: [],
			hasMore: false,
			revision: 0,
			change: {
				kind: "replace",
				entries: []
			}
		};
		const PR_DETAIL_CACHE_LIMIT = 20;
		const prDetailCache = /* @__PURE__ */ new Map();
		function readPrDetailCache(key) {
			const value = prDetailCache.get(key);
			if (value) {
				prDetailCache.delete(key);
				prDetailCache.set(key, value);
			}
			return value;
		}
		function writePrDetailCache(key, value) {
			prDetailCache.delete(key);
			if (prDetailCache.size >= PR_DETAIL_CACHE_LIMIT) prDetailCache.delete(prDetailCache.keys().next().value);
			prDetailCache.set(key, value);
		}
		const HIDDEN_REPOSITORIES_KEY = "prAssistant.hiddenRepositories.v1";
		const REVIEW_SESSION_LINKS_KEY = "prAssistant.reviewSessionLinks.v1";
		const UPGRADE_DOC_SESSION_LINKS_KEY = "prAssistant.upgradeDocSessionLinks.v1";
		const CONFLICT_LINKS_KEY = "prAssistant.conflictLinks.v1";
		function reviewLinkKey(repository, pullRequest) {
			return `${repository.workspaceId}:${pullRequest.number}`;
		}
		function readSessionLinks$1(storageKey) {
			try {
				const value = JSON.parse(window.localStorage.getItem(storageKey) ?? "{}");
				return value && typeof value === "object" ? value : {};
			} catch {
				return {};
			}
		}
		function linkedSession(repository, pullRequest, storageKey) {
			const value = readSessionLinks$1(storageKey)[reviewLinkKey(repository, pullRequest)];
			return typeof value === "string" && value ? value : null;
		}
		function saveSession(repository, pullRequest, sessionId, storageKey) {
			const links = readSessionLinks$1(storageKey);
			links[reviewLinkKey(repository, pullRequest)] = String(sessionId);
			window.localStorage.setItem(storageKey, JSON.stringify(links));
		}
		function readConflictLinks() {
			try {
				const value = JSON.parse(window.localStorage.getItem(CONFLICT_LINKS_KEY) ?? "{}");
				return value && typeof value === "object" ? value : {};
			} catch {
				return {};
			}
		}
		function conflictLink(repository, pullRequest) {
			const value = readConflictLinks()[reviewLinkKey(repository, pullRequest)];
			return value && typeof value.operationId === "string" && typeof value.sessionId === "string" ? value : null;
		}
		function saveConflictLink(repository, pullRequest, value) {
			const links = readConflictLinks();
			links[reviewLinkKey(repository, pullRequest)] = value;
			window.localStorage.setItem(CONFLICT_LINKS_KEY, JSON.stringify(links));
		}
		function findReviewSession(ctx, repository, pullRequest) {
			return findTaskSession(ctx, repository, pullRequest, REVIEW_SESSION_LINKS_KEY, `[PR #${pullRequest.number}] ${pullRequest.title}`);
		}
		function findUpgradeDocSession(ctx, repository, pullRequest) {
			return findTaskSession(ctx, repository, pullRequest, UPGRADE_DOC_SESSION_LINKS_KEY, `[升级文档 PR #${pullRequest.number}] ${pullRequest.title}`);
		}
		function findTaskSession(ctx, repository, pullRequest, storageKey, expectedTitle) {
			const snapshot = ctx.sessions.list.getSnapshot();
			const hasConversation = (id) => snapshot.byId[id]?.blank === false;
			const linked = linkedSession(repository, pullRequest, storageKey);
			if (linked && hasConversation(linked)) return linked;
			return snapshot.ids.find((id) => {
				const summary = snapshot.byId[id];
				return summary?.title === expectedTitle && summary.cwd === repository.localPath && summary.blank === false;
			}) ?? null;
		}
		function useReviewResult(ctx, sessionId) {
			const binding = sessionId ? ctx.sessions.binding(sessionId) : void 0;
			const source = binding?.eventSource;
			const window = (0, react.useSyncExternalStore)((listener) => source?.subscribe(listener) ?? (() => {}), () => source?.getSnapshot() ?? EMPTY_REVIEW_EVENTS, () => source?.getSnapshot() ?? EMPTY_REVIEW_EVENTS);
			if ((0, react.useSyncExternalStore)((listener) => binding?.session.subscribe(listener) ?? (() => {}), () => binding?.session.getSnapshot().running ?? false, () => binding?.session.getSnapshot().running ?? false)) return null;
			for (let index = window.entries.length - 1; index >= 0; index -= 1) {
				const entry = window.entries[index];
				if (entry?.type !== "event" || entry.event.type !== "assistant/message") continue;
				const text = entry.event.data.message.content.filter((block) => block.type === "text").map((block) => block.text).join("\n").trim();
				if (text) return {
					text,
					time: entry.event.time
				};
			}
			return null;
		}
		function readHiddenRepositories() {
			try {
				const value = JSON.parse(window.localStorage.getItem(HIDDEN_REPOSITORIES_KEY) ?? "[]");
				return new Set(Array.isArray(value) ? value.filter((item) => typeof item === "string") : []);
			} catch {
				return /* @__PURE__ */ new Set();
			}
		}
		function relativeTime(value) {
			const elapsed = Date.now() - new Date(value).getTime();
			if (!Number.isFinite(elapsed)) return "";
			const hours = Math.max(0, Math.floor(elapsed / 36e5));
			if (hours < 1) return "刚刚更新";
			if (hours < 24) return `${hours} 小时前`;
			return `${Math.floor(hours / 24)} 天前`;
		}
		async function copyToClipboard(text) {
			try {
				if (navigator.clipboard?.writeText) {
					await navigator.clipboard.writeText(text);
					return true;
				}
			} catch {}
			try {
				const textarea = document.createElement("textarea");
				textarea.value = text;
				textarea.style.position = "fixed";
				textarea.style.opacity = "0";
				document.body.appendChild(textarea);
				textarea.select();
				const ok = document.execCommand("copy");
				document.body.removeChild(textarea);
				return ok;
			} catch {
				return false;
			}
		}
		function CopyButton({ text, label = "复制" }) {
			const [copied, setCopied] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (!copied) return;
				const timer = window.setTimeout(() => setCopied(false), 1600);
				return () => window.clearTimeout(timer);
			}, [copied]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-live": "polite",
				onClick: () => {
					copyToClipboard(text).then((ok) => {
						if (ok) setCopied(true);
					});
				},
				children: copied ? "已复制 ✓" : label
			});
		}
		async function inspectWorkspace(workspace) {
			try {
				const query = new URLSearchParams({ path: workspace.path });
				const response = await fetch(`/api/tomato-board/pr/repository?${query}`, { headers: { accept: "application/json" } });
				const body = await response.json();
				if (!response.ok) throw new Error(body.error || `请求失败 (${response.status})`);
				return {
					...body,
					workspaceId: workspace.workspaceId,
					workspaceTitle: workspace.title,
					localPath: workspace.path
				};
			} catch (error) {
				return {
					workspaceId: workspace.workspaceId,
					workspaceTitle: workspace.title,
					localPath: workspace.path,
					openCount: 0,
					pullRequests: [],
					error: error instanceof Error ? error.message : "仓库读取失败"
				};
			}
		}
		async function inspectWorkspaces(workspaces, concurrency = 4) {
			const results = new Array(workspaces.length);
			let cursor = 0;
			await Promise.all(Array.from({ length: Math.min(concurrency, workspaces.length) }, async () => {
				while (cursor < workspaces.length) {
					const index = cursor;
					cursor += 1;
					const workspace = workspaces[index];
					if (!workspace) break;
					results[index] = await inspectWorkspace(workspace);
				}
			}));
			return results;
		}
		function FileDiff({ diff }) {
			if (!diff) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: pr_assistant_module_css_default.diffUnavailable,
				children: "该文件没有可展示的文本差异，可能是二进制文件或平台省略了补丁。"
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
				className: pr_assistant_module_css_default.diffBlock,
				children: diff.split("\n").map((line, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: line.startsWith("+") ? pr_assistant_module_css_default.diffAdd : line.startsWith("-") ? pr_assistant_module_css_default.diffDelete : line.startsWith("@@") ? pr_assistant_module_css_default.diffHunk : void 0,
					children: [line || " ", "\\n"]
				}, index))
			});
		}
		async function readApiJson(response) {
			const text = await response.text();
			let body;
			try {
				body = JSON.parse(text);
			} catch {
				if (response.status === 404) throw new Error("提交详情接口尚未加载，请重启 Harness Desktop 后重试");
				throw new Error(text.trim() || `接口返回了无效数据 (${response.status})`);
			}
			if (!response.ok) throw new Error(body.error || `请求失败 (${response.status})`);
			return body;
		}
		function CommitRow({ commit, repositoryPath }) {
			const [open, setOpen] = (0, react.useState)(false);
			const [files, setFiles] = (0, react.useState)(null);
			const [loading, setLoading] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(null);
			const [copied, setCopied] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (!open || files || loading) return;
				const controller = new AbortController();
				setLoading(true);
				setError(null);
				const query = new URLSearchParams({
					path: repositoryPath,
					sha: commit.sha
				});
				fetch(`/api/tomato-board/pr/commit?${query}`, {
					headers: { accept: "application/json" },
					signal: controller.signal
				}).then(async (response) => {
					setFiles((await readApiJson(response)).files ?? []);
				}).catch((reason) => {
					if (reason instanceof Error && reason.name === "AbortError") return;
					setError(reason instanceof Error ? reason.message : "提交详情读取失败");
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, [
				commit.sha,
				files,
				open,
				repositoryPath
			]);
			async function copySha() {
				if (await copyToClipboard(commit.sha)) setCopied(true);
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: pr_assistant_module_css_default.commitRow,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						className: pr_assistant_module_css_default.commitMain,
						type: "button",
						"aria-expanded": open,
						title: open ? "收起提交详情" : "展开提交详情",
						onClick: () => setOpen((value) => !value),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: pr_assistant_module_css_default.disclosureIcon,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 12 12",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m4.5 2.5 3.5 3.5-3.5 3.5" })
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: pr_assistant_module_css_default.commitMeta,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: commit.title || "无提交说明" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								commit.author || "未知作者",
								" · ",
								relativeTime(commit.committedAt)
							] })]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						className: pr_assistant_module_css_default.commitShaButton,
						type: "button",
						title: copied ? "已复制" : "复制完整 commit hash",
						"aria-label": copied ? `已复制 ${commit.sha}` : `复制 ${commit.sha}`,
						"aria-pressed": copied,
						onClick: () => void copySha(),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: commit.sha.slice(0, 7) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: pr_assistant_module_css_default.commitShaCopyHint,
							"aria-hidden": "true",
							children: copied ? "✓" : "⧉"
						})]
					}),
					commit.url ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						className: pr_assistant_module_css_default.commitExternal,
						type: "button",
						"aria-label": "打开提交",
						title: "打开提交",
						onClick: () => window.open(commit.url, "_blank", "noopener,noreferrer"),
						children: "↗"
					}) : null
				]
			}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: pr_assistant_module_css_default.commitBody,
				children: [
					loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: pr_assistant_module_css_default.commitState,
						children: "正在读取提交变更…"
					}) : null,
					error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: pr_assistant_module_css_default.commitState,
						role: "alert",
						children: error
					}) : null,
					files ? files.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
						className: pr_assistant_module_css_default.commitFiles,
						children: files.map((file) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: pr_assistant_module_css_default.disclosureIcon,
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 12 12",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m4.5 2.5 3.5 3.5-3.5 3.5" })
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: pr_assistant_module_css_default.fileStatus,
								children: file.status === "added" ? "A" : file.status === "deleted" ? "D" : file.status === "renamed" ? "R" : "M"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: file.path }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: pr_assistant_module_css_default.fileCounts,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("i", { children: ["+", file.additions] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: ["−", file.deletions] })]
							})
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileDiff, { diff: file.diff })] }) }, `${file.previousPath}:${file.path}`))
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: pr_assistant_module_css_default.commitState,
						children: "该提交没有可展示的文件变更。"
					}) : null
				]
			}) : null] });
		}
		function CommitView({ commits, repositoryPath }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: pr_assistant_module_css_default.commitView,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h3", { children: ["按提交查看 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: commits.length })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
					className: pr_assistant_module_css_default.commitList,
					children: commits.map((commit) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CommitRow, {
						commit,
						repositoryPath
					}, commit.sha))
				})]
			});
		}
		function conflictLabel(detail) {
			if (detail.conflictStatus === "conflicting") return "存在冲突";
			if (detail.conflictStatus === "mergeable") return "无冲突";
			return "待平台检测";
		}
		function buildReviewPrompt(repository, pullRequest, detail) {
			const commits = detail.commits.length ? detail.commits.map((commit, index) => `${index + 1}. ${commit.sha.slice(0, 12)} ${commit.title || "无提交说明"}（${commit.author || "未知作者"}）`).join("\n") : "提交信息暂不可用。";
			const description = detail.description.trim() || "未提供 PR 说明。";
			const platformCommand = repository.provider === "gitee" ? `如需补充证据，可使用只读命令 gitee code pr view ${pullRequest.number} 和 gitee code pr diff ${pullRequest.number}。` : `如需补充证据，可使用 GitHub API 或当前可用的 GitHub 工具读取 PR #${pullRequest.number} 的完整 diff。`;
			return [
				`请对当前仓库的 PR #${pullRequest.number} 做一次严格的代码评审。`,
				`标题：${detail.title}`,
				`分支：${detail.sourceBranch} → ${detail.targetBranch}`,
				`PR 说明：\n${description}`,
				`当前摘要：${detail.changedFiles} 个文件，+${detail.additions}/-${detail.deletions}，合并状态：${conflictLabel(detail)}${detail.mergeStatus ? `（平台原始状态：${detail.mergeStatus}）` : ""}。`,
				`本 PR 的提交记录（共 ${detail.commitCount ?? detail.commits.length} 个）：\n${commits}`,
				"先结合 PR 说明和每条 commit 的标题理解需求目标与实现演进，再检查最终 diff。不要把明确属于需求目标的行为变化本身当成风险；只有当实现偏离目标、破坏既有约束，或存在可复现缺陷时才报告。commit 信息用于理解意图，不能替代代码证据。",
				platformCommand,
				"重点检查正确性、回归风险、安全性、并发/状态一致性、边界条件、性能和缺失测试。",
				"只报告可以用代码证据证明的问题；每条问题标注严重级别、文件路径、紧凑行号范围、触发场景和修复建议。",
				"回复必须简明且仅保留必要信息：不要复述 PR 背景、检查过程或给出泛化建议；每个问题最多一个短段落。",
				"如果没有发现问题，只回复“未发现明确问题”，必要时再用一行列出关键未验证风险。",
				"本次只做只读评审；不要修改代码、提交分支、合并 PR 或向代码平台发表评论，除非我之后明确授权。"
			].join("\n");
		}
		const UPGRADE_DOC_SKILL_PATH = "/Users/gengfeng/.cursor/skills/gitee-pr-code-review/upgrade-document/SKILL.md";
		function buildUpgradeDocPrompt(repository, pullRequest, detail) {
			const commits = detail.commits.length ? detail.commits.map((commit, index) => `${index + 1}. ${commit.sha.slice(0, 12)} ${commit.title || "无提交说明"}（${commit.author || "未知作者"}）`).join("\n") : "提交信息暂不可用。";
			const description = detail.description.trim() || "未提供 PR 说明。";
			return [
				`请基于当前仓库的 PR #${pullRequest.number} 一键整理本期升级文档。`,
				`标题：${detail.title}`,
				`分支：${detail.sourceBranch} → ${detail.targetBranch}`,
				`PR 说明：\n${description}`,
				`本 PR 的提交记录（共 ${detail.commitCount ?? detail.commits.length} 个）：\n${commits}`,
				`工作流程：先阅读 ${UPGRADE_DOC_SKILL_PATH}（跳过 frontmatter，其 references/ 相对链接同目录解析），严格按其中「升级文档」流程执行：固定本轮 Git 证据、提取并核验番茄卡片、区分需求与独立 Bugfix、检查 YAML 配置与前后置操作、核验卡片测试与完成状态。`,
				"如果该文件不可读，按以下要点执行：从 commit subject/body 和 PR 关联信息提取番茄卡片编号；Story/需求类型进需求表，独立 Bug 按卡片去重后单列 Bugfix（格式 `- [卡片编号](真实卡片链接) 修复说明。`）；子 Bug 归入对应需求不重复展示；负责人和 QA 从卡片字段读取；检查 YAML/环境变量/迁移等前后置操作；说明文案用一句话表达用户可感知的变化。",
				"本期升级日期、飞书文档位置或上期模板等缺失信息直接问我，不要编造；不要为缺失字段阻塞可以完成的部分。",
				`交付要求：先把预览以 Markdown 写入 ${repository.localPath}/upgrade-preview-pr-${pullRequest.number}.md（排版等同正式文档，不含待确认标记和过程说明；这是本地预览草稿，不要提交或 push）；最终回复只需说明预览文件位置，并注明“说明文案由 AI 根据卡片和代码变化整理”；我明确确认后才允许写入飞书。`,
				"本次只做只读整理；不要修改代码、提交分支、合并 PR、流转卡片或向代码平台发表评论，除非我之后明确授权。"
			].join("\n");
		}
		function buildConflictPrompt(pullRequest, operation) {
			return [
				`请在当前本地仓库中处理 PR #${pullRequest.number} 的合并冲突。`,
				`源分支：${operation.sourceBranch}（预检版本 ${operation.sourceSha}）`,
				`目标分支：${operation.targetBranch}（预检版本 ${operation.targetSha}）`,
				"你已获得修改仓库的授权，但绝对不要 push、force push、rebase、reset --hard 或清理用户文件。",
				`第一步确认仓库路径为 ${operation.path}，执行 git status，并切换/确认当前分支必须是 ${operation.sourceBranch}；若不一致或工作区不干净，立即停止并说明。`,
				`使用锁定的目标提交 ${operation.targetSha} 合并到当前源分支（git merge --no-ff --no-commit ${operation.targetSha}），逐项解决冲突。`,
				"理解源分支与目标分支双方意图后再解决，不得简单选择 ours/theirs 覆盖；解决后检查不存在未合并文件，并运行 git diff --check。",
				"识别并运行与改动相关的仓库测试或类型检查；如果测试失败，修复后重试。无法运行的测试必须明确说明原因。",
				`确认无未解决冲突后提交，提交标题使用“Resolve conflicts for PR #${pullRequest.number}”。只提交本次冲突处理产生的修改。`,
				"最终回复必须包含：1. 提交 hash；2. 测试命令及结果；3. 修改位置（文件及关键区域）；4. 每处冲突的处理逻辑。不要执行 push，推送由用户在 PR 助手中确认。"
			].join("\n");
		}
		function flattenModels(catalog) {
			const models = [];
			const routableProviders = new Set(catalog.routableProviders);
			for (const group of catalog.groups) {
				if (!routableProviders.has(group.id)) continue;
				for (const model of group.models) models.push({
					key: `${group.id}\u0000${model.id}`,
					provider: group.id,
					model: model.id,
					label: model.name,
					providerName: group.name,
					...model.description ? { description: model.description } : {},
					...model.reasoning?.defaultEffort ? { reasoningEffort: model.reasoning.defaultEffort } : {}
				});
			}
			return models;
		}
		function AiReviewDialog({ ctx, repository, pullRequest, detail, mode = "review", onClose, onStarted }) {
			const isUpgradeDoc = mode === "upgrade-doc";
			const [models, setModels] = (0, react.useState)([]);
			const [selectedKey, setSelectedKey] = (0, react.useState)("");
			const [loading, setLoading] = (0, react.useState)(true);
			const [starting, setStarting] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				let active = true;
				ctx.remote.session.modelCatalog().then((result) => {
					if (!active) return;
					if (!result.ok) throw new Error(`${result.error.code}: ${result.error.message}`);
					const next = flattenModels(result.value);
					setModels(next);
					setSelectedKey(next.find((model) => model.provider === result.value.default.provider && model.model === result.value.default.model)?.key ?? next[0]?.key ?? "");
				}).catch((reason) => {
					if (active) setError(reason instanceof Error ? reason.message : "模型列表读取失败");
				}).finally(() => {
					if (active) setLoading(false);
				});
				return () => {
					active = false;
				};
			}, [ctx]);
			async function startReview() {
				const selected = models.find((model) => model.key === selectedKey);
				if (!selected || starting) return;
				setStarting(true);
				setError(null);
				try {
					const sessionId = await ctx.sessions.create({ workspaceId: repository.workspaceId });
					const selectedResult = await ctx.remote.session.selectModel({
						sessionId,
						provider: selected.provider,
						model: selected.model,
						...selected.reasoningEffort ? { reasoningEffort: selected.reasoningEffort } : {}
					});
					if (!selectedResult.ok) throw new Error(`模型选择失败：${selectedResult.error.message}`);
					const session = ctx.sessions.binding(sessionId)?.session;
					if (!session) throw new Error("新建对话未能在 Harness 中加载");
					const renamed = await session.rename(isUpgradeDoc ? `[升级文档 PR #${pullRequest.number}] ${pullRequest.title}` : `[PR #${pullRequest.number}] ${pullRequest.title}`);
					if (!renamed.ok) throw new Error(`对话命名失败：${renamed.error.message}`);
					const prompt = isUpgradeDoc ? buildUpgradeDocPrompt(repository, pullRequest, detail) : buildReviewPrompt(repository, pullRequest, detail);
					const prompted = await session.prompt([{
						type: "text",
						text: prompt
					}], "queue");
					if (!prompted.ok) throw new Error(`任务发送失败：${prompted.error.message}`);
					saveSession(repository, pullRequest, sessionId, isUpgradeDoc ? UPGRADE_DOC_SESSION_LINKS_KEY : REVIEW_SESSION_LINKS_KEY);
					ctx.sessions.open(sessionId);
					onStarted();
				} catch (reason) {
					setError(reason instanceof Error ? reason.message : isUpgradeDoc ? "升级文档任务启动失败" : "AI 评审启动失败");
				} finally {
					setStarting(false);
				}
			}
			const selected = models.find((model) => model.key === selectedKey);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: pr_assistant_module_css_default.modalBackdrop,
				role: "presentation",
				onMouseDown: (event) => {
					if (event.target === event.currentTarget) onClose();
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: pr_assistant_module_css_default.reviewDialog,
					role: "dialog",
					"aria-modal": "true",
					"aria-labelledby": "ai-review-title",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: pr_assistant_module_css_default.eyebrow,
							children: isUpgradeDoc ? "UPGRADE DOC" : "AI CODE REVIEW"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							id: "ai-review-title",
							children: isUpgradeDoc ? "选择整理模型" : "选择评审模型"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: isUpgradeDoc ? `将为 ${repository.repository} 的 PR #${pullRequest.number} 创建一个只读升级文档对话，先交付本地预览。` : `将为 ${repository.repository} 的 PR #${pullRequest.number} 创建一个只读评审对话。` }),
						error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: pr_assistant_module_css_default.reviewError,
							role: "alert",
							children: error
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: pr_assistant_module_css_default.modelField,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Harness 模型" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
								disabled: loading || starting,
								value: selectedKey,
								onChange: (event) => setSelectedKey(event.target.value),
								children: models.map((model) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
									value: model.key,
									children: [
										model.providerName,
										" · ",
										model.label
									]
								}, model.key))
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: pr_assistant_module_css_default.modelHint,
							children: loading ? "正在读取可用模型…" : selected?.description || selected?.providerName || "没有可用模型"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: starting,
							onClick: onClose,
							children: "取消"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: !selected || loading || starting,
							onClick: () => void startReview(),
							children: starting ? "正在创建…" : isUpgradeDoc ? "生成升级文档" : "开始 AI 评审"
						})] })
					]
				})
			});
		}
		function PrAssistant({ ctx, close, active: visible = true, hostMode = "harness", onManageWorkspaces, onAntigravityAction }) {
			const panelRef = (0, react.useRef)(null);
			const repositoryGridRef = (0, react.useRef)(null);
			const [repositoryScroll, setRepositoryScroll] = (0, react.useState)({
				canScroll: false,
				atStart: true,
				atEnd: true,
				current: 1,
				progress: 0
			});
			const refreshGeneration = (0, react.useRef)(0);
			const workspaces = (0, react.useSyncExternalStore)((listener) => ctx.workspaces.list.subscribe(listener), () => ctx.workspaces.list.getSnapshot(), () => ctx.workspaces.list.getSnapshot());
			const overviewKey = "pr-overview:" + JSON.stringify(workspaces.items.map((workspace) => [workspace.workspaceId, workspace.path]).sort());
			const overviewScope = (0, react.useRef)(overviewKey);
			const [results, setResults] = (0, react.useState)(() => readViewCache(overviewKey, isPrOverview) ?? []);
			const resultsRef = (0, react.useRef)(results);
			resultsRef.current = results;
			const [loading, setLoading] = (0, react.useState)(false);
			const [query, setQuery] = (0, react.useState)("");
			const [hiddenRepositories, setHiddenRepositories] = (0, react.useState)(readHiddenRepositories);
			const [restoreOpen, setRestoreOpen] = (0, react.useState)(false);
			const [restoreWorkspaceId, setRestoreWorkspaceId] = (0, react.useState)("");
			const [selection, setSelection] = (0, react.useState)(null);
			const [detail, setDetail] = (0, react.useState)(null);
			const [detailLoading, setDetailLoading] = (0, react.useState)(false);
			const [detailError, setDetailError] = (0, react.useState)(null);
			const [reviewDialog, setReviewDialog] = (0, react.useState)(null);
			const [commitView, setCommitView] = (0, react.useState)(false);
			const [conflict, setConflict] = (0, react.useState)(null);
			const [conflictStatus, setConflictStatus] = (0, react.useState)(null);
			const [conflictBusy, setConflictBusy] = (0, react.useState)(false);
			const [conflictError, setConflictError] = (0, react.useState)(null);
			const [pushed, setPushed] = (0, react.useState)(false);
			const [commentBusy, setCommentBusy] = (0, react.useState)(false);
			const [commentStatus, setCommentStatus] = (0, react.useState)(null);
			const updateRepositoryScroll = (0, react.useCallback)(() => {
				const grid = repositoryGridRef.current;
				if (!grid) return;
				const cards = grid.querySelectorAll("[data-repository-card]");
				const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
				const left = Math.min(maxScroll, Math.max(0, grid.scrollLeft));
				const canScroll = maxScroll > 1;
				let current = 1;
				if (cards.length > 1) {
					const gap = Number.parseFloat(window.getComputedStyle(grid).columnGap) || 0;
					const step = cards[0].getBoundingClientRect().width + gap;
					if (step > 0) current = Math.min(cards.length, Math.floor((left + 1) / step) + 1);
				}
				const next = {
					canScroll,
					atStart: !canScroll || left <= 1,
					atEnd: !canScroll || left >= maxScroll - 1,
					current,
					progress: canScroll ? left / maxScroll : 0
				};
				setRepositoryScroll((previous) => Object.keys(next).every((key) => previous[key] === next[key]) ? previous : next);
			}, []);
			function scrollRepositories(direction) {
				const grid = repositoryGridRef.current;
				if (!grid) return;
				const firstCard = grid.querySelector("[data-repository-card]");
				const gap = Number.parseFloat(window.getComputedStyle(grid).columnGap) || 0;
				const distance = firstCard ? firstCard.getBoundingClientRect().width + gap : grid.clientWidth * .85;
				const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
				grid.scrollBy({
					left: direction * distance,
					behavior
				});
			}
			async function refresh() {
				const generation = ++refreshGeneration.current;
				setLoading(true);
				try {
					const next = await inspectWorkspaces(workspaces.items);
					if (generation === refreshGeneration.current) {
						const merged = next.map((repo) => {
							const previous = resultsRef.current.find((value) => value.workspaceId === repo.workspaceId && value.localPath === repo.localPath);
							return repo.error && previous ? {
								...previous,
								error: repo.error
							} : repo;
						});
						setResults(merged);
						if (next.some((repo) => !repo.error) || next.length === 0) writeViewCache(overviewKey, merged);
					}
				} finally {
					if (generation === refreshGeneration.current) setLoading(false);
				}
			}
			(0, react.useEffect)(() => {
				if (!visible) return;
				if (overviewScope.current !== overviewKey) {
					overviewScope.current = overviewKey;
					setResults(readViewCache(overviewKey, isPrOverview) ?? []);
				}
				refresh();
				return () => {
					refreshGeneration.current += 1;
				};
			}, [
				workspaces.items,
				overviewKey,
				visible
			]);
			(0, react.useEffect)(() => {
				if (!visible || !selection) return;
				const cacheKey = JSON.stringify([selection.repository.localPath, selection.pullRequest.number]);
				const controller = new AbortController();
				const query = new URLSearchParams({
					path: selection.repository.localPath,
					number: String(selection.pullRequest.number),
					_t: String(Date.now())
				});
				setDetail(readPrDetailCache(cacheKey) ?? null);
				setDetailError(null);
				setDetailLoading(true);
				fetch(`/api/tomato-board/pr/pull-request?${query}`, {
					headers: { accept: "application/json" },
					signal: controller.signal
				}).then(async (response) => {
					const body = await response.json();
					if (!response.ok) throw new Error(body.error || `请求失败 (${response.status})`);
					if (!controller.signal.aborted) {
						writePrDetailCache(cacheKey, body);
						setDetail(body);
					}
				}).catch((error) => {
					if (error instanceof Error && error.name === "AbortError") return;
					setDetailError(error instanceof Error ? error.message : "PR 详情读取失败");
				}).finally(() => {
					if (!controller.signal.aborted) setDetailLoading(false);
				});
				return () => controller.abort();
			}, [selection, visible]);
			(0, react.useEffect)(() => {
				setCommitView(false);
				setConflict(selection ? conflictLink(selection.repository, selection.pullRequest) : null);
				setConflictStatus(null);
				setConflictError(null);
				setPushed(false);
				setCommentStatus(null);
			}, [selection]);
			(0, react.useEffect)(() => {
				if (!visible || !conflict) return;
				let active = true;
				let timer;
				const refreshStatus = async () => {
					try {
						const query = new URLSearchParams({ operationId: conflict.operationId });
						const status = await readApiJson(await fetch(`/api/tomato-board/pr/conflict/status?${query}`, { headers: { accept: "application/json" } }));
						if (active) setConflictStatus(status);
					} catch (reason) {
						if (active) setConflictError(reason instanceof Error ? reason.message : "冲突处理状态读取失败");
					}
					if (active) timer = window.setTimeout(refreshStatus, 2e3);
				};
				refreshStatus();
				return () => {
					active = false;
					if (timer !== void 0) window.clearTimeout(timer);
				};
			}, [conflict, visible]);
			const filtered = (0, react.useMemo)(() => {
				const needle = query.trim().toLowerCase();
				const visible = results.filter((result) => !hiddenRepositories.has(result.workspaceId));
				if (!needle) return visible;
				return visible.filter((result) => [
					result.workspaceTitle,
					result.repository,
					result.provider
				].some((value) => value?.toLowerCase().includes(needle)));
			}, [
				hiddenRepositories,
				query,
				results
			]);
			(0, react.useEffect)(() => {
				if (!visible || selection) return;
				const grid = repositoryGridRef.current;
				if (!grid) return;
				let frame = 0;
				const scheduleUpdate = () => {
					if (frame) return;
					frame = window.requestAnimationFrame(() => {
						frame = 0;
						updateRepositoryScroll();
					});
				};
				const handleWheel = (event) => {
					if (event.defaultPrevented || event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
					const verticalList = (event.target instanceof Element ? event.target : null)?.closest(`.${pr_assistant_module_css_default.prList}`);
					if (verticalList && verticalList.scrollHeight > verticalList.clientHeight + 1) return;
					const maxScroll = grid.scrollWidth - grid.clientWidth;
					if (maxScroll <= 1) return;
					const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? grid.clientWidth : 1;
					const next = Math.min(maxScroll, Math.max(0, grid.scrollLeft + event.deltaY * unit));
					if (Math.abs(next - grid.scrollLeft) < 1) return;
					event.preventDefault();
					grid.scrollLeft = next;
				};
				const observer = new ResizeObserver(scheduleUpdate);
				observer.observe(grid);
				grid.querySelectorAll("[data-repository-card]").forEach((card) => observer.observe(card));
				grid.addEventListener("scroll", scheduleUpdate, { passive: true });
				grid.addEventListener("wheel", handleWheel, { passive: false });
				updateRepositoryScroll();
				return () => {
					observer.disconnect();
					grid.removeEventListener("scroll", scheduleUpdate);
					grid.removeEventListener("wheel", handleWheel);
					if (frame) window.cancelAnimationFrame(frame);
				};
			}, [
				filtered.length,
				selection,
				updateRepositoryScroll,
				visible
			]);
			const visibleResults = results.filter((result) => !hiddenRepositories.has(result.workspaceId));
			const total = visibleResults.reduce((sum, result) => sum + result.openCount, 0);
			const healthy = visibleResults.filter((result) => !result.error).length;
			function hideRepository(workspaceId) {
				setHiddenRepositories((current) => {
					const next = new Set(current).add(workspaceId);
					window.localStorage.setItem(HIDDEN_REPOSITORIES_KEY, JSON.stringify([...next]));
					return next;
				});
			}
			function restoreRepository(workspaceId) {
				setHiddenRepositories((current) => {
					const next = new Set(current);
					next.delete(workspaceId);
					window.localStorage.setItem(HIDDEN_REPOSITORIES_KEY, JSON.stringify([...next]));
					setRestoreOpen(false);
					setRestoreWorkspaceId("");
					return next;
				});
			}
			async function publishReviewToPr() {
				if (!selection || !reviewResult || commentBusy) return;
				if (reviewResult.text.length > 2e4) {
					setCommentStatus("AI 分析结果超过 20000 个字符，无法发布，请先在会话中精简内容。");
					return;
				}
				if (!window.confirm(`确认将当前 AI 分析结果评论到 PR #${selection.pullRequest.number}？\n\n发布后会对仓库协作者可见。`)) return;
				setCommentBusy(true);
				setCommentStatus(null);
				try {
					await readApiJson(await fetch("/api/tomato-board/pr/review/comment", {
						method: "POST",
						headers: {
							accept: "application/json",
							"content-type": "application/json",
							"x-pr-assistant-action": "1"
						},
						body: JSON.stringify({
							path: selection.repository.localPath,
							number: selection.pullRequest.number,
							body: reviewResult.text
						})
					}));
					setCommentStatus("已成功评论到 PR。");
				} catch (reason) {
					setCommentStatus(reason instanceof Error ? reason.message : "PR 评论发布失败");
				} finally {
					setCommentBusy(false);
				}
			}
			async function startConflictResolution() {
				if (!selection || !detail || conflictBusy) return;
				setConflictBusy(true);
				setConflictError(null);
				try {
					const preflight = await readApiJson(await fetch("/api/tomato-board/pr/conflict/preflight", {
						method: "POST",
						headers: {
							accept: "application/json",
							"content-type": "application/json",
							"x-pr-assistant-action": "1"
						},
						body: JSON.stringify({
							path: selection.repository.localPath,
							number: selection.pullRequest.number
						})
					}));
					if (hostMode === "antigravity" && onAntigravityAction) {
						const link = {
							...preflight,
							sessionId: ""
						};
						onAntigravityAction({
							kind: "conflict",
							title: `处理 PR #${selection.pullRequest.number} 合并冲突`,
							subtitle: `${selection.repository.repository ?? selection.repository.workspaceTitle} · ${link.sourceBranch} ← ${link.targetBranch}`,
							prompt: buildConflictPrompt(selection.pullRequest, link),
							repositoryPath: preflight.path,
							pullRequestNumber: selection.pullRequest.number,
							pullRequestUrl: selection.pullRequest.url
						});
						return;
					}
					const sessionId = await ctx.sessions.create({ cwd: preflight.path });
					const catalog = await ctx.remote.session.modelCatalog();
					if (!catalog.ok) throw new Error(`模型列表读取失败：${catalog.error.message}`);
					const selected = catalog.value.default;
					const selectedResult = await ctx.remote.session.selectModel({
						sessionId,
						...selected
					});
					if (!selectedResult.ok) throw new Error(`模型选择失败：${selectedResult.error.message}`);
					const session = ctx.sessions.binding(sessionId)?.session;
					if (!session) throw new Error("新建冲突处理对话未能在 Harness 中加载");
					const renamed = await session.rename(`[PR #${selection.pullRequest.number}] 处理合并冲突`);
					if (!renamed.ok) throw new Error(`对话命名失败：${renamed.error.message}`);
					const link = {
						...preflight,
						sessionId: String(sessionId)
					};
					const prompted = await session.prompt([{
						type: "text",
						text: buildConflictPrompt(selection.pullRequest, link)
					}], "queue");
					if (!prompted.ok) throw new Error(`冲突处理任务发送失败：${prompted.error.message}`);
					saveConflictLink(selection.repository, selection.pullRequest, link);
					setConflict(link);
					ctx.sessions.open(sessionId);
				} catch (reason) {
					setConflictError(reason instanceof Error ? reason.message : "冲突处理启动失败");
				} finally {
					setConflictBusy(false);
				}
			}
			async function pushConflictResolution() {
				if (!conflict || !conflictStatus?.pushReady || conflictBusy) return;
				if (!window.confirm(`确认将 ${conflictStatus.headSha.slice(0, 12)} 推送到 origin/${conflict.sourceBranch}？`)) return;
				setConflictBusy(true);
				setConflictError(null);
				try {
					await readApiJson(await fetch("/api/tomato-board/pr/conflict/push", {
						method: "POST",
						headers: {
							accept: "application/json",
							"content-type": "application/json",
							"x-pr-assistant-action": "1"
						},
						body: JSON.stringify({
							operationId: conflict.operationId,
							expectedHead: conflictStatus.headSha
						})
					}));
					setPushed(true);
				} catch (reason) {
					setConflictError(reason instanceof Error ? reason.message : "推送失败");
				} finally {
					setConflictBusy(false);
				}
			}
			function openAiReview() {
				if (!selection) return;
				if (hostMode === "antigravity" && detail && onAntigravityAction) {
					onAntigravityAction({
						kind: "review",
						title: `AI 评审 PR #${selection.pullRequest.number}`,
						subtitle: `${selection.repository.repository ?? selection.repository.workspaceTitle} · ${selection.pullRequest.title}`,
						prompt: buildReviewPrompt(selection.repository, selection.pullRequest, detail),
						repositoryPath: selection.repository.localPath,
						pullRequestNumber: selection.pullRequest.number,
						pullRequestUrl: selection.pullRequest.url
					});
					return;
				}
				setReviewDialog("review");
			}
			function openUpgradeDoc() {
				if (!selection) return;
				if (hostMode === "antigravity" && detail && onAntigravityAction) {
					onAntigravityAction({
						kind: "upgrade-doc",
						title: `生成升级文档 PR #${selection.pullRequest.number}`,
						subtitle: `${selection.repository.repository ?? selection.repository.workspaceTitle} · ${selection.pullRequest.title}`,
						prompt: buildUpgradeDocPrompt(selection.repository, selection.pullRequest, detail),
						repositoryPath: selection.repository.localPath,
						pullRequestNumber: selection.pullRequest.number,
						pullRequestUrl: selection.pullRequest.url
					});
					return;
				}
				setReviewDialog("upgrade-doc");
			}
			const linkedSessionId = selection ? findReviewSession(ctx, selection.repository, selection.pullRequest) : null;
			const hasLinkedReview = linkedSessionId !== null;
			const reviewResult = useReviewResult(ctx, linkedSessionId);
			const upgradeDocSessionId = selection ? findUpgradeDocSession(ctx, selection.repository, selection.pullRequest) : null;
			const hasLinkedUpgradeDoc = upgradeDocSessionId !== null;
			const upgradeDocBinding = upgradeDocSessionId ? ctx.sessions.binding(upgradeDocSessionId) : void 0;
			const upgradeDocRunning = (0, react.useSyncExternalStore)((listener) => upgradeDocBinding?.session.subscribe(listener) ?? (() => {}), () => upgradeDocBinding?.session.getSnapshot().running ?? false, () => upgradeDocBinding?.session.getSnapshot().running ?? false);
			const [upgradeDocPreview, setUpgradeDocPreview] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				setUpgradeDocPreview(null);
				if (!visible || !selection || !hasLinkedUpgradeDoc || upgradeDocRunning) return;
				const controller = new AbortController();
				const query = new URLSearchParams({
					path: selection.repository.localPath,
					number: String(selection.pullRequest.number),
					_t: String(Date.now())
				});
				fetch(`/api/tomato-board/pr/upgrade-doc?${query}`, {
					headers: { accept: "application/json" },
					signal: controller.signal
				}).then(async (response) => {
					if (response.status === 404) return;
					const body = await readApiJson(response);
					if (!controller.signal.aborted) setUpgradeDocPreview(body);
				}).catch(() => {});
				return () => controller.abort();
			}, [
				visible,
				selection,
				hasLinkedUpgradeDoc,
				upgradeDocRunning
			]);
			const conflictSessionId = conflict?.sessionId;
			const conflictResult = useReviewResult(ctx, conflictSessionId ?? null);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				ref: panelRef,
				className: pr_assistant_module_css_default.workbench,
				"aria-label": "PR 助手",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: pr_assistant_module_css_default.header,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: pr_assistant_module_css_default.headerIdentity,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: pr_assistant_module_css_default.titleRow,
								children: [
									selection && commitView ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										className: pr_assistant_module_css_default.titleBack,
										type: "button",
										"aria-label": "返回 PR 详情",
										title: "返回 PR 详情",
										onClick: () => setCommitView(false),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronLeft, { size: 15 })
									}) : null,
									selection && !commitView ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										className: pr_assistant_module_css_default.titleBack,
										type: "button",
										"aria-label": "返回 PR 列表",
										title: "返回 PR 列表",
										onClick: () => setSelection(null),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronLeft, { size: 15 })
									}) : null,
									selection ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", { children: commitView ? `#${selection.pullRequest.number} 按提交查看` : `#${selection.pullRequest.number} PR 详情` }) : null
								]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: selection ? commitView ? `${detail?.commits.length ?? 0} 个提交` : selection.repository.repository : `${healthy} 个代码仓库 · ${total} 个待处理 PR` })]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: pr_assistant_module_css_default.actions,
							children: !selection ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: pr_assistant_module_css_default.search,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSearch, { size: 14 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										value: query,
										onChange: (event) => setQuery(event.target.value),
										placeholder: "搜索仓库…"
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: loading,
									onClick: () => void refresh(),
									style: {
										display: "inline-flex",
										alignItems: "center",
										gap: 5
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 13 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: loading ? "同步中…" : "刷新" })]
								}),
								hostMode === "antigravity" && onManageWorkspaces ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onManageWorkspaces,
									style: {
										display: "inline-flex",
										alignItems: "center",
										gap: 5
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderGit, { size: 13 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "管理仓库" })]
								}) : null,
								hiddenRepositories.size ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setRestoreWorkspaceId("");
										setRestoreOpen(true);
									},
									children: [
										"恢复隐藏 (",
										hiddenRepositories.size,
										")"
									]
								}) : null
							] }) : null
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: pr_assistant_module_css_default.scrollArea,
						children: selection ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("main", {
							className: pr_assistant_module_css_default.detail,
							children: [
								detailLoading && !detail ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: pr_assistant_module_css_default.detailState,
									children: "正在读取 PR 详情…"
								}) : null,
								detailError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: pr_assistant_module_css_default.detailState,
									role: "alert",
									children: detailError
								}) : null,
								detail ? commitView ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CommitView, {
									commits: detail.commits,
									repositoryPath: selection.repository.localPath
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.detailHero,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
												detail.author,
												" · ",
												relativeTime(detail.updatedAt)
											] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: detail.title }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("code", { children: [
												detail.sourceBranch,
												" → ",
												detail.targetBranch
											] })
										] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: pr_assistant_module_css_default.detailActions,
											children: [
												detail.conflictStatus === "conflicting" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													className: pr_assistant_module_css_default.conflictButton,
													type: "button",
													disabled: conflictBusy,
													onClick: () => void startConflictResolution(),
													children: conflict ? "重新处理冲突" : conflictBusy ? "正在预检…" : "一键处理冲突"
												}) : null,
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													className: pr_assistant_module_css_default.reviewButton,
													type: "button",
													onClick: openAiReview,
													children: hasLinkedReview ? "重新分析" : "AI 评审"
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													className: pr_assistant_module_css_default.docButton,
													type: "button",
													onClick: openUpgradeDoc,
													children: hasLinkedUpgradeDoc ? "重新生成升级文档" : "生成升级文档"
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => window.open(detail.url, "_blank", "noopener,noreferrer"),
													children: "打开 PR ↗"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.detailStats,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												className: pr_assistant_module_css_default.commitStat,
												type: "button",
												disabled: detail.commitCount === null,
												onClick: () => setCommitView(true),
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: detail.commitCount ?? "—" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: detail.commitCount === null ? "提交数暂不可用" : "提交 · 点击查看" })]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: detail.changedFiles }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "变更文件" })] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
												className: pr_assistant_module_css_default.addition,
												children: ["+", detail.additions]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "新增行" })] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
												className: pr_assistant_module_css_default.deletion,
												children: ["−", detail.deletions]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "删除行" })] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												title: detail.mergeStatus ? `平台状态：${detail.mergeStatus}` : void 0,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
													className: detail.conflictStatus === "conflicting" ? pr_assistant_module_css_default.conflict : detail.conflictStatus === "mergeable" ? pr_assistant_module_css_default.clean : pr_assistant_module_css_default.unknown,
													children: conflictLabel(detail)
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "冲突状态" })]
											})
										]
									}),
									detail.description ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.description,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "说明" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: detail.description })]
									}) : null,
									conflict || conflictError ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.conflictResult,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: pr_assistant_module_css_default.eyebrow,
												children: "CONFLICT RESOLUTION"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "冲突处理" })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.conflictResultActions,
												children: [conflictSessionId ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														ctx.sessions.open(conflictSessionId);
														close();
													},
													children: "打开处理会话 ↗"
												}) : null, conflictStatus?.pushReady && !pushed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													className: pr_assistant_module_css_default.pushButton,
													type: "button",
													disabled: conflictBusy,
													onClick: () => void pushConflictResolution(),
													children: conflictBusy ? "推送中…" : `Push 到 ${conflictStatus.sourceBranch}`
												}) : null]
											})] }),
											conflictError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: pr_assistant_module_css_default.reviewError,
												role: "alert",
												children: conflictError
											}) : null,
											pushed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.conflictSuccess,
												children: ["已成功推送到 origin/", conflict?.sourceBranch]
											}) : null,
											conflictStatus ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.conflictFacts,
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["当前分支 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: conflictStatus.currentBranch || "detached HEAD" })] }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["工作区 ", conflictStatus.clean ? "干净" : "有未提交修改"] }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["未解决冲突 ", conflictStatus.unresolved.length] }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["目标已合并 ", conflictStatus.targetMerged ? "是" : "否"] }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["提交 ", conflictStatus.hasCommit ? conflictStatus.headSha.slice(0, 12) : "尚未生成"] })
												]
											}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: pr_assistant_module_css_default.commitState,
												children: "正在读取仓库处理状态…"
											}),
											conflictStatus?.changedFiles.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.conflictChanges,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", { children: "已提交修改位置" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", { children: conflictStatus.changedFiles.map((file) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: file.status }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: file.path })] }, `${file.status}:${file.path}`)) })]
											}) : null,
											conflictResult ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.conflictLogic,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", { children: "AI 处理逻辑与测试结果" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", { children: conflictResult.text })]
											}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: pr_assistant_module_css_default.commitState,
												children: "AI 正在处理；完成后将在此回填修改位置、测试结果和处理逻辑。"
											})
										]
									}) : null,
									reviewResult ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.reviewResult,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: pr_assistant_module_css_default.eyebrow,
												children: "AI REVIEW"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "AI 分析结果" })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.reviewResultActions,
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CopyButton, { text: reviewResult.text }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: commentBusy,
														onClick: () => void publishReviewToPr(),
														children: commentBusy ? "发布中…" : "评论到 PR"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															if (linkedSessionId) {
																ctx.sessions.open(linkedSessionId);
																close();
															}
														},
														children: "打开评审对话 ↗"
													})
												]
											})] }),
											commentStatus ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: commentStatus === "已成功评论到 PR。" ? pr_assistant_module_css_default.commentSuccess : pr_assistant_module_css_default.reviewError,
												role: "status",
												children: commentStatus
											}) : null,
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", { children: reviewResult.text })
										]
									}) : hasLinkedReview ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.reviewPending,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: pr_assistant_module_css_default.eyebrow,
												children: "AI REVIEW"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: "AI 分析正在处理中" }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (linkedSessionId) {
														ctx.sessions.open(linkedSessionId);
														close();
													}
												},
												children: "查看评审对话"
											})
										]
									}) : null,
									upgradeDocPreview ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.reviewResult,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: pr_assistant_module_css_default.eyebrow,
											children: "UPGRADE DOC"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h3", { children: ["升级文档预览 · ", upgradeDocPreview.fileName] })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: pr_assistant_module_css_default.reviewResultActions,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CopyButton, {
												text: upgradeDocPreview.content,
												label: "复制 Markdown"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (upgradeDocSessionId) {
														ctx.sessions.open(upgradeDocSessionId);
														close();
													}
												},
												children: "打开升级文档对话 ↗"
											})]
										})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("pre", { children: [upgradeDocPreview.content, upgradeDocPreview.truncated ? "\n…（内容过长，已截断，完整内容请查看产物文件）" : ""] })]
									}) : hasLinkedUpgradeDoc ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.reviewPending,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: pr_assistant_module_css_default.eyebrow,
												children: "UPGRADE DOC"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: upgradeDocRunning ? "升级文档正在整理中" : "预览文件尚未生成，请到对话中确认进度" }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (upgradeDocSessionId) {
														ctx.sessions.open(upgradeDocSessionId);
														close();
													}
												},
												children: "查看升级文档对话"
											})
										]
									}) : null,
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
										className: pr_assistant_module_css_default.files,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h3", { children: ["文件差异 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: detail.files.length })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", { children: detail.files.map((file) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", { children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: pr_assistant_module_css_default.disclosureIcon,
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
													viewBox: "0 0 12 12",
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m4.5 2.5 3.5 3.5-3.5 3.5" })
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: pr_assistant_module_css_default.fileStatus,
												children: file.status === "added" ? "A" : file.status === "deleted" ? "D" : file.status === "renamed" ? "R" : "M"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: file.path }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: pr_assistant_module_css_default.fileCounts,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("i", { children: ["+", file.additions] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: ["−", file.deletions] })]
											})
										] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileDiff, { diff: file.diff })] }) }, `${file.previousPath}:${file.path}`)) })]
									})
								] }) : null
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: pr_assistant_module_css_default.repositoryView,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("main", {
								ref: repositoryGridRef,
								className: pr_assistant_module_css_default.grid,
								tabIndex: 0,
								"aria-label": "PR 仓库列表，可使用左右方向键横向浏览",
								children: [filtered.map((result) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
									className: pr_assistant_module_css_default.repo,
									"data-repository-card": true,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: pr_assistant_module_css_default.repoHeader,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.repoIdentity,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: pr_assistant_module_css_default.provider,
													children: result.provider ?? "GIT"
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
													title: result.repository ?? result.workspaceTitle,
													children: result.repository ?? result.workspaceTitle
												})]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.repoTools,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: result.openCount ? pr_assistant_module_css_default.countActive : pr_assistant_module_css_default.count,
													children: [result.openCount, " 个 PR"]
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													className: pr_assistant_module_css_default.hideRepo,
													type: "button",
													onClick: () => hideRepository(result.workspaceId),
													children: "隐藏"
												})]
											})]
										}),
										result.error && !result.pullRequests.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: pr_assistant_module_css_default.error,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: "无法读取" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: result.error })]
										}) : result.pullRequests.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
											className: pr_assistant_module_css_default.prList,
											children: result.pullRequests.map((pr) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: pr_assistant_module_css_default.prRow,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													className: pr_assistant_module_css_default.prMain,
													type: "button",
													onClick: () => setSelection({
														repository: result,
														pullRequest: pr
													}),
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: pr_assistant_module_css_default.prNumber,
															children: ["#", pr.number]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: pr_assistant_module_css_default.prTitle,
															children: pr.title
														}),
														pr.draft ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: pr_assistant_module_css_default.draft,
															children: "草稿"
														}) : null,
														pr.conflictStatus === "conflicting" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: pr_assistant_module_css_default.conflictTag,
															children: "冲突"
														}) : pr.conflictStatus === "unknown" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: pr_assistant_module_css_default.unknownTag,
															children: "待检测"
														}) : null,
														pr.sourceBranch || pr.targetBranch ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: pr_assistant_module_css_default.branches,
															children: [
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: pr_assistant_module_css_default.sourceBranch,
																	title: `来源分支：${pr.sourceBranch || "未知"}`,
																	children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: pr.sourceBranch || "未知" })
																}),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconArrowRight, {
																	size: 11,
																	className: pr_assistant_module_css_default.branchArrow
																}),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: pr_assistant_module_css_default.targetBranch,
																	title: `目标分支：${pr.targetBranch || "未知"}`,
																	children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: pr.targetBranch || "未知" })
																})
															]
														}) : null,
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: pr_assistant_module_css_default.meta,
															children: [
																pr.author || "未知作者",
																" · ",
																relativeTime(pr.updatedAt)
															]
														})
													]
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													className: pr_assistant_module_css_default.externalLink,
													type: "button",
													"aria-label": "打开 PR",
													title: "打开 PR",
													onClick: () => window.open(pr.url, "_blank", "noopener,noreferrer"),
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
														"aria-hidden": "true",
														viewBox: "0 0 16 16",
														children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6 3H3.8A1.8 1.8 0 0 0 2 4.8v7.4A1.8 1.8 0 0 0 3.8 14h7.4a1.8 1.8 0 0 0 1.8-1.8V10M9 2h5v5M14 2 7.5 8.5" })
													})
												})]
											}) }, pr.number))
										}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: pr_assistant_module_css_default.empty,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "✓" }),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "队列已清空" }),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: "当前没有待处理的 PR" })
											]
										}),
										result.truncated ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: pr_assistant_module_css_default.notice,
											children: "仅显示前 100 个 PR"
										}) : null
									]
								}, result.workspaceId)), !loading && filtered.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: pr_assistant_module_css_default.noResults,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: workspaces.items.length === 0 ? "尚未添加本地代码仓库" : "没有匹配的仓库" }), hostMode === "antigravity" && onManageWorkspaces ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: {
											marginTop: 12,
											padding: "6px 14px",
											borderRadius: 9,
											border: "0.5px solid rgba(0,122,255,0.3)",
											background: "rgba(0,122,255,0.1)",
											color: "#007aff",
											cursor: "pointer",
											fontWeight: 600
										},
										onClick: onManageWorkspaces,
										children: "管理仓库"
									}) : null]
								}) : null]
							}), repositoryScroll.canScroll && filtered.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("nav", {
								className: pr_assistant_module_css_default.repositoryNavigation,
								"aria-label": "仓库横向导航",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: pr_assistant_module_css_default.repositoryPosition,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", { children: [
											repositoryScroll.current,
											" / ",
											filtered.length
										] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "滚轮、触控板或按钮横向浏览" })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: pr_assistant_module_css_default.repositoryScrollProgress,
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { transform: `scaleX(${Math.max(.04, repositoryScroll.progress)})` } })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: pr_assistant_module_css_default.repositoryScrollActions,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "上一个仓库",
											title: "上一个仓库",
											disabled: repositoryScroll.atStart,
											onClick: () => scrollRepositories(-1),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
												"aria-hidden": "true",
												viewBox: "0 0 16 16",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m10 3-5 5 5 5" })
											})
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "下一个仓库",
											title: "下一个仓库",
											disabled: repositoryScroll.atEnd,
											onClick: () => scrollRepositories(1),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
												"aria-hidden": "true",
												viewBox: "0 0 16 16",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m6 3 5 5-5 5" })
											})
										})]
									})
								]
							}) : null]
						})
					}),
					reviewDialog && selection && detail ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AiReviewDialog, {
						ctx,
						repository: selection.repository,
						pullRequest: selection.pullRequest,
						detail,
						mode: reviewDialog,
						onClose: () => setReviewDialog(null),
						onStarted: close
					}) : null,
					restoreOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: pr_assistant_module_css_default.modalBackdrop,
						role: "presentation",
						onMouseDown: (event) => {
							if (event.target === event.currentTarget) setRestoreOpen(false);
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: pr_assistant_module_css_default.restoreDialog,
							role: "dialog",
							"aria-modal": "true",
							"aria-labelledby": "restore-repository-title",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: pr_assistant_module_css_default.eyebrow,
									children: "HIDDEN REPOSITORIES"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
									id: "restore-repository-title",
									children: "恢复隐藏仓库"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "选择一个仓库恢复到 PR 助手。" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", { children: results.filter((result) => hiddenRepositories.has(result.workspaceId)).map((result) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									type: "radio",
									name: "restore-repository",
									value: result.workspaceId,
									checked: restoreWorkspaceId === result.workspaceId,
									onChange: () => setRestoreWorkspaceId(result.workspaceId)
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: result.repository ?? result.workspaceTitle }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: result.workspaceTitle })] })] }) }, result.workspaceId)) }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setRestoreOpen(false),
									children: "取消"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: !restoreWorkspaceId,
									onClick: () => restoreRepository(restoreWorkspaceId),
									children: "恢复所选仓库"
								})] })
							]
						})
					}) : null
				]
			});
		}
		//#endregion
		//#region \0dsh-css:/Users/gengfeng/dsh-tomato-board/plugins/tomato-board/src/client/team-management.module.css.mjs
		const css$2 = ".io-G1G_page{--tomato-accent:var(--dsw-alias-state-business-primary,#007aff);--tomato-accent-soft:color-mix(in srgb, var(--tomato-accent) 12%, transparent);--tm-hairline:color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 88%, transparent);--tm-shadow-card:0 1px 2px #0000000b, 0 0 0 .5px var(--tm-hairline);--tm-shadow-pill:0 1px 3px #00000014, 0 0 0 .5px #0000000f;--tm-spring:cubic-bezier(.22, 1, .36, 1);min-height:0;color:var(--dsw-alias-label-primary,#1d1d1f);flex:1;padding:16px 20px 24px;overflow:auto}.io-G1G_page *{box-sizing:border-box}.io-G1G_page button,.io-G1G_page select,.io-G1G_page input{font:inherit;color:inherit;border:.5px solid var(--tm-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 88%, transparent);min-width:0;transition:background .18s var(--tm-spring), border-color .18s var(--tm-spring), box-shadow .18s var(--tm-spring), transform .12s var(--tm-spring);border-radius:9px;padding:7px 12px}.io-G1G_page button{cursor:pointer;white-space:nowrap}.io-G1G_page button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,#7676801f)}.io-G1G_page button:active:not(:disabled){transform:scale(.975)}.io-G1G_page button:disabled{opacity:.45;cursor:wait}.io-G1G_page :focus-visible{outline:2px solid var(--tomato-accent);outline-offset:2px}.io-G1G_page h3,.io-G1G_page h4,.io-G1G_page p{margin:0}.io-G1G_panelHeader,.io-G1G_listHeading,.io-G1G_rankLabel{justify-content:space-between;align-items:center;gap:12px;display:flex}.io-G1G_caption,.io-G1G_footnote,.io-G1G_itemText small,.io-G1G_rankRow small,.io-G1G_listHeading span{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:11.5px;line-height:1.5}.io-G1G_eyebrow{letter-spacing:.08em;color:var(--dsw-alias-label-secondary,#6e6e73);font-size:10.5px;font-weight:600}.io-G1G_headerControls{align-items:center;gap:8px;display:flex}.io-G1G_headerControls label{color:var(--dsw-alias-label-secondary,#6e6e73);align-items:center;gap:7px;font-size:12px;display:flex}.io-G1G_headerControls select{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);width:min(320px,34vw);min-width:0;height:29px;color:var(--dsw-alias-label-primary,#1d1d1f);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);font:inherit;border-radius:9px;padding:0 10px;font-size:12px}.io-G1G_headerIconButton{border-radius:9px;width:29px;min-width:29px;height:29px;min-height:29px;padding:0!important}.io-G1G_columns{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:start;gap:16px;display:grid}.io-G1G_panel{background:var(--dsw-alias-bg-layer-1,#fff);min-width:0;box-shadow:var(--tm-shadow-card);border:0;border-radius:16px;padding:18px}.io-G1G_panelHeader{border-bottom:.5px solid var(--tm-hairline);padding-bottom:12px}.io-G1G_panelHeader h3{letter-spacing:-.015em;white-space:nowrap;font-size:15px;font-weight:600}.io-G1G_panelHeader select{max-width:65%;padding:5px 10px;font-size:12px}.io-G1G_panelHeader button{font-size:12px}.io-G1G_teamsHeader{border-bottom:.5px solid var(--tm-hairline);justify-content:space-between;align-items:center;padding-bottom:12px;display:flex}.io-G1G_teamsHeader h3{letter-spacing:-.015em;font-size:15px;font-weight:600}.io-G1G_addTeamButton{height:30px;font-weight:600;min-width:0!important;color:var(--tomato-accent)!important;background:var(--tomato-accent-soft)!important;border-color:#0000!important;padding:0 11px!important;font-size:12px!important}.io-G1G_addTeamButton:hover{background:color-mix(in srgb, var(--tomato-accent) 18%, transparent)!important}.io-G1G_teamEditor{background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#7676801a) 65%, transparent);border-radius:11px;align-items:center;gap:7px;margin:10px 0;padding:9px;display:flex}.io-G1G_teamEditor input{flex:1;min-width:0}.io-G1G_teamEditor button{padding:6px 10px;font-size:11.5px}.io-G1G_teamAccordions{gap:10px;margin-top:12px;display:grid}.io-G1G_teamAccordion{border:.5px solid var(--tm-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-base,#f5f5f7) 48%, transparent);border-radius:13px;overflow:visible}.io-G1G_teamAccordionHeader{align-items:center;gap:2px;min-height:44px;padding:4px 8px;display:flex}.io-G1G_teamToggle{text-align:left;align-items:center;gap:8px;min-width:0;display:flex;background:0 0!important;border:0!important;padding:6px!important}.io-G1G_teamToggle strong{text-overflow:ellipsis;min-width:0;font-size:13px;font-weight:600;overflow:hidden}.io-G1G_teamToggle small{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:11px}.io-G1G_renameTeam{width:27px;height:27px;margin-left:-2px;min-width:27px!important;color:var(--dsw-alias-label-secondary,#6e6e73)!important;background:0 0!important;border-color:#0000!important;padding:0!important}.io-G1G_renameTeam:hover{color:var(--tomato-accent)!important}.io-G1G_chevron{color:var(--dsw-alias-label-tertiary,#8e8e93);transition:transform .18s var(--tm-spring);align-items:center;display:inline-flex}.io-G1G_teamToggle[aria-expanded=true] .io-G1G_chevron{color:var(--tomato-accent);transform:rotate(90deg)}.io-G1G_teamRowActions{gap:2px;margin-left:auto;display:flex}.io-G1G_teamRowActions button{width:27px;min-width:27px;height:27px;color:var(--dsw-alias-label-secondary,#6e6e73);background:0 0;border-color:#0000;padding:0}.io-G1G_teamRowActions button:last-child:hover{color:#ff3b30}.io-G1G_teamBody{border-top:.5px solid var(--tm-hairline);padding:10px 12px 12px;position:relative}.io-G1G_teamBodyToolbar{color:var(--dsw-alias-label-secondary,#6e6e73);justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;display:flex}.io-G1G_smallAddButton{font-weight:550;border-radius:7px!important;padding:4px 9px!important;font-size:11px!important}.io-G1G_teamBodyEmpty{color:var(--dsw-alias-label-secondary,#6e6e73);text-align:center;padding:22px 8px 10px;font-size:11.5px}.io-G1G_memberRow{align-items:center;gap:4px;display:flex}.io-G1G_memberRow .io-G1G_rankLabel{flex:1;min-width:0}.io-G1G_rankIndex{font-variant-numeric:tabular-nums;flex:0 0 22px;width:22px;font-size:11.5px;color:var(--dsw-alias-label-tertiary,#8e8e93)!important}.io-G1G_memberAvatar{background:var(--tomato-accent-soft);border-radius:9px;flex:0 0 28px;place-items:center;width:28px;height:28px;font-weight:650;display:inline-grid;color:var(--tomato-accent)!important;font-size:12px!important}.io-G1G_memberIdentity{z-index:1;flex:1;gap:1px;min-width:0;display:grid;position:relative}.io-G1G_memberIdentity strong{text-overflow:ellipsis;font-weight:550;overflow:hidden}.io-G1G_memberIdentity small{color:var(--dsw-alias-label-tertiary,#8e8e93);font-size:10.5px;font-weight:400}.io-G1G_rankFill{z-index:0;border-radius:inherit;background:color-mix(in srgb, var(--tomato-accent) 16%, transparent);pointer-events:none;max-width:100%;position:absolute;inset:0 auto 0 0}.io-G1G_rankLabel>.io-G1G_rankIndex,.io-G1G_rankLabel>.io-G1G_memberAvatar,.io-G1G_rankLabel>b{z-index:1;position:relative}.io-G1G_removeMember{opacity:0;width:25px;height:25px;min-width:25px!important;color:var(--dsw-alias-label-tertiary,#8e8e93)!important;background:0 0!important;border-color:#0000!important;padding:0!important}.io-G1G_memberRow:hover .io-G1G_removeMember,.io-G1G_removeMember:focus-visible{opacity:1}.io-G1G_removeMember:hover{color:#ff3b30!important}.io-G1G_summary{justify-content:space-between;align-items:center;gap:16px;padding:18px 0;display:flex}.io-G1G_total{font-variant-numeric:tabular-nums;letter-spacing:-.04em;font-size:46px;font-weight:650;line-height:1.1}.io-G1G_total small{letter-spacing:0;color:var(--dsw-alias-label-secondary,#6e6e73);font-size:15px;font-weight:500}.io-G1G_pie{background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#76768029) 85%, transparent);border-radius:50%;flex:0 0 148px;width:148px;height:148px;padding:19px;position:relative;transform:rotate(-90deg);box-shadow:0 12px 32px #00000017}.io-G1G_pie:after{content:\"\";border:.5px solid color-mix(in srgb, var(--tomato-accent) 22%, transparent);border-radius:50%;position:absolute;inset:-6px}.io-G1G_pie>div{z-index:1;background:var(--dsw-alias-bg-layer-1,#fff);width:100%;height:100%;box-shadow:inset 0 0 0 .5px var(--tm-hairline);border-radius:50%;flex-direction:column;justify-content:center;align-items:center;display:flex;position:relative;transform:rotate(90deg)}.io-G1G_pie strong{font-variant-numeric:tabular-nums;font-size:27px;font-weight:650;line-height:1}.io-G1G_pie span{letter-spacing:.06em;color:var(--dsw-alias-label-secondary,#6e6e73);margin-top:4px;font-size:10px}.io-G1G_listHeading{padding:10px 0}.io-G1G_listHeading h4{font-size:13px;font-weight:600}.io-G1G_item{border-top:.5px solid var(--tm-hairline);border-radius:10px;align-items:center;gap:10px;padding:10px 12px;transition:background .14s;display:flex}.io-G1G_dot{border-radius:3px;flex-shrink:0;width:8px;height:8px}.io-G1G_itemText{flex:1;min-width:0}.io-G1G_itemTitle{color:inherit;overflow-wrap:anywhere;font-size:13px;font-weight:500;line-height:1.48;text-decoration:none}.io-G1G_itemText small{margin-right:7px;font-size:10.5px;display:inline-block}.io-G1G_itemPoints{white-space:nowrap;font-variant-numeric:tabular-nums;font-size:12px;font-weight:600}.io-G1G_item button{padding:5px 8px;font-size:11px}.io-G1G_item[role=button]{cursor:pointer}.io-G1G_item[role=button]:hover{background:var(--dsw-alias-interactive-bg-hover,#76768014)}.io-G1G_item[role=button]:focus-visible{outline:2px solid var(--tomato-accent);outline-offset:2px}.io-G1G_chips{flex-wrap:wrap;gap:8px;margin:12px 0 8px;display:flex}.io-G1G_chips>span{background:var(--dsw-alias-interactive-bg-hover,#7676801a);border-radius:999px;align-items:center;gap:6px;padding:3px 5px 3px 10px;font-size:12px;display:flex}.io-G1G_chips button{background:0 0;border:0;padding:1px 5px}.io-G1G_ranking{gap:4px;margin-top:8px;display:grid}.io-G1G_rankRow{border-radius:10px}.io-G1G_rankLabel{text-align:left;background:0 0;border:0;border-radius:10px;gap:8px;width:100%;min-height:48px;padding:6px 8px;font-size:13px;position:relative}.io-G1G_rankLabel:hover{color:var(--tomato-accent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb, var(--tomato-accent) 42%, transparent);background:0 0!important}.io-G1G_rankLabel[aria-pressed=true]{color:var(--tomato-accent);box-shadow:inset 0 0 0 1.5px var(--tomato-accent);background:0 0!important}.io-G1G_rankLabel[aria-pressed=true] .io-G1G_memberAvatar{background:var(--tomato-accent);color:#fff!important}.io-G1G_rankLabel b{font-variant-numeric:tabular-nums;flex:none;font-size:12.5px;font-weight:600}.io-G1G_track{display:none}.io-G1G_footnote{border-top:.5px solid var(--tm-hairline);padding-top:12px;font-size:11px;margin-top:20px!important}.io-G1G_empty{text-align:center;color:var(--dsw-alias-label-secondary,#6e6e73);padding:36px 12px;font-size:13px}.io-G1G_empty h4{margin-bottom:8px}.io-G1G_emptyIcon{color:var(--tomato-accent);margin-bottom:12px;font-size:32px;display:block}.io-G1G_error{color:#ff3b30;overflow-wrap:anywhere;padding:10px 0;font-size:12px}.io-G1G_notice{color:var(--dsw-alias-label-secondary,#6e6e73);padding:8px 0;font-size:12px}.io-G1G_teamHeader{overflow:visible}.io-G1G_addPeopleRoot{position:relative}.io-G1G_addPeople{z-index:30;border:.5px solid var(--tm-hairline);background:var(--dsw-alias-bg-layer-2,#fff);border-radius:14px;width:min(330px,72vw);padding:12px;position:absolute;top:calc(100% + 7px);right:0;box-shadow:0 18px 48px #00000024,0 2px 8px #0000000f}.io-G1G_addPeopleTitle{justify-content:space-between;align-items:center;gap:10px;display:flex;margin:0 0 8px!important}.io-G1G_addPeopleTitle strong{font-size:12.5px;font-weight:600}.io-G1G_addPeopleTitle button{border-radius:7px;justify-content:center;min-width:26px;height:26px;width:26px!important;padding:0!important}.io-G1G_addPeople input{width:100%}.io-G1G_addPeople>div:last-child{max-height:210px;margin-top:8px;overflow:auto}.io-G1G_addPeople>div:last-child>button{text-align:left;border:0;border-radius:8px;gap:8px;width:100%;display:flex}.io-G1G_addPeople small{opacity:.6;flex:1}.io-G1G_metricToolbar{color:var(--dsw-alias-label-secondary,#6e6e73);font-variant-numeric:tabular-nums;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;font-size:12px;display:flex}.io-G1G_metricToolbar>div{border:.5px solid var(--tm-hairline);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#7676801f) 70%, transparent);border-radius:10px;gap:2px;padding:3px;display:inline-flex}.io-G1G_metricToolbar button{color:var(--dsw-alias-label-secondary,#6e6e73);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:7.5px;padding:5px 12px;font-size:12px;font-weight:500}.io-G1G_metricToolbar button[aria-pressed=true]{color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:var(--tm-shadow-pill);font-weight:600}.io-G1G_secondaryMetric{color:var(--dsw-alias-label-secondary,#6e6e73);margin-top:6px;font-size:12px;display:block}@media (width<=1000px){.io-G1G_columns{grid-template-columns:1fr}.io-G1G_page{padding:14px}}@media (width<=620px){.io-G1G_teamHeader{flex-direction:column;align-items:flex-start}.io-G1G_teamActions{justify-content:flex-start}.io-G1G_memberToolbar{flex-direction:column;align-items:stretch}}@media (width<=540px){.io-G1G_page{padding:10px}.io-G1G_panel{padding:14px}.io-G1G_headerControls label>span{display:none}.io-G1G_headerControls select{width:min(220px,55vw)}.io-G1G_pie{flex-basis:120px;width:120px;height:120px;padding:15px}.io-G1G_total{font-size:40px}.io-G1G_item{gap:7px}}";
		const tagId$2 = "@stephen1620/dsh-tomato-board/team-management.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@stephen1620/dsh-tomato-board";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		var team_management_module_css_default = {
			"addPeople": "io-G1G_addPeople",
			"addPeopleRoot": "io-G1G_addPeopleRoot",
			"addPeopleTitle": "io-G1G_addPeopleTitle",
			"addTeamButton": "io-G1G_addTeamButton",
			"caption": "io-G1G_caption",
			"chevron": "io-G1G_chevron",
			"chips": "io-G1G_chips",
			"columns": "io-G1G_columns",
			"dot": "io-G1G_dot",
			"empty": "io-G1G_empty",
			"emptyIcon": "io-G1G_emptyIcon",
			"error": "io-G1G_error",
			"eyebrow": "io-G1G_eyebrow",
			"footnote": "io-G1G_footnote",
			"headerControls": "io-G1G_headerControls",
			"headerIconButton": "io-G1G_headerIconButton",
			"item": "io-G1G_item",
			"itemPoints": "io-G1G_itemPoints",
			"itemText": "io-G1G_itemText",
			"itemTitle": "io-G1G_itemTitle",
			"listHeading": "io-G1G_listHeading",
			"memberAvatar": "io-G1G_memberAvatar",
			"memberIdentity": "io-G1G_memberIdentity",
			"memberRow": "io-G1G_memberRow",
			"memberToolbar": "io-G1G_memberToolbar",
			"metricToolbar": "io-G1G_metricToolbar",
			"notice": "io-G1G_notice",
			"page": "io-G1G_page",
			"panel": "io-G1G_panel",
			"panelHeader": "io-G1G_panelHeader",
			"pie": "io-G1G_pie",
			"rankFill": "io-G1G_rankFill",
			"rankIndex": "io-G1G_rankIndex",
			"rankLabel": "io-G1G_rankLabel",
			"rankRow": "io-G1G_rankRow",
			"ranking": "io-G1G_ranking",
			"removeMember": "io-G1G_removeMember",
			"renameTeam": "io-G1G_renameTeam",
			"secondaryMetric": "io-G1G_secondaryMetric",
			"smallAddButton": "io-G1G_smallAddButton",
			"summary": "io-G1G_summary",
			"teamAccordion": "io-G1G_teamAccordion",
			"teamAccordionHeader": "io-G1G_teamAccordionHeader",
			"teamAccordions": "io-G1G_teamAccordions",
			"teamActions": "io-G1G_teamActions",
			"teamBody": "io-G1G_teamBody",
			"teamBodyEmpty": "io-G1G_teamBodyEmpty",
			"teamBodyToolbar": "io-G1G_teamBodyToolbar",
			"teamEditor": "io-G1G_teamEditor",
			"teamHeader": "io-G1G_teamHeader",
			"teamRowActions": "io-G1G_teamRowActions",
			"teamToggle": "io-G1G_teamToggle",
			"teamsHeader": "io-G1G_teamsHeader",
			"total": "io-G1G_total",
			"track": "io-G1G_track"
		};
		//#endregion
		//#region src/team-metrics.ts
		function teamDate(value) {
			if (typeof value !== "string" && typeof value !== "number") return "";
			if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/u.test(value)) {
				const time = Date.parse(`${value}T00:00:00Z`);
				return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? value : "";
			}
			const time = typeof value === "number" ? value : Date.parse(value);
			return Number.isFinite(time) ? new Date(time + 8 * 36e5).toISOString().slice(0, 10) : "";
		}
		//#endregion
		//#region \0dsh-css:/Users/gengfeng/dsh-tomato-board/plugins/tomato-board/src/client/tag.module.css.mjs
		const css$1 = ".KP77Yq_tag{--tag-border-color:color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 90%, transparent);--tag-text-color:var(--dsw-alias-label-secondary,#6e6e73);--tag-bg-color:color-mix(in srgb, var(--dsw-alias-bg-overlay,#76768017) 70%, transparent);--tag-weight:500;overflow-wrap:anywhere;border:.5px solid var(--tag-border-color);max-width:100%;color:var(--tag-text-color);background:var(--tag-bg-color);font-size:11px;font-weight:var(--tag-weight);white-space:normal;border-radius:6px;flex:none;padding:2px 7px;line-height:1.35;transition:background .15s cubic-bezier(.22,1,.36,1),border-color .15s cubic-bezier(.22,1,.36,1),opacity .15s}.KP77Yq_toned{--tag-border-color:color-mix(in srgb, var(--tag-tone) 24%, transparent);--tag-text-color:var(--tag-tone);--tag-bg-color:color-mix(in srgb, var(--tag-tone) 10%, transparent);--tag-weight:500}.KP77Yq_tag.KP77Yq_toggle{cursor:pointer;min-height:26px;font:inherit;font-size:11.5px;font-weight:var(--tag-weight);border-radius:999px;align-items:center;padding:3px 11px;line-height:1.35;display:inline-flex}.KP77Yq_tag.KP77Yq_toggle:hover{background:var(--dsw-alias-interactive-bg-hover,#76768024)}.KP77Yq_tag.KP77Yq_toggle:active{transform:scale(.97)}.KP77Yq_tag.KP77Yq_toned.KP77Yq_toggle:hover{background:color-mix(in srgb, var(--tag-tone) 16%, transparent)}.KP77Yq_tag.KP77Yq_toggle:focus-visible{outline:2px solid var(--tag-tone,var(--dsw-alias-state-business-primary,#007aff));outline-offset:2px}.KP77Yq_off{opacity:.46;filter:saturate(.45)}";
		const tagId$1 = "@stephen1620/dsh-tomato-board/tag.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@stephen1620/dsh-tomato-board";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		var tag_module_css_default = {
			"off": "KP77Yq_off",
			"tag": "KP77Yq_tag",
			"toggle": "KP77Yq_toggle",
			"toned": "KP77Yq_toned"
		};
		//#endregion
		//#region src/client/Tag.tsx
		/**
		* The one tag chip used across the workbench — card metadata, filter chips and
		* status labels. Static usage renders a span; interactive usage renders a
		* toggle button. Only callers that pass `tone` get a colored chip (by
		* convention just the item-type tags).
		*/
		function Tag({ children, tone, interactive = false, pressed, title, className, onClick }) {
			const style = tone === void 0 ? void 0 : { "--tag-tone": tone };
			const classes = [
				tag_module_css_default.tag,
				tone === void 0 ? "" : tag_module_css_default.toned,
				interactive ? tag_module_css_default.toggle : "",
				interactive && pressed === false ? tag_module_css_default.off : "",
				className
			].filter(Boolean).join(" ");
			if (interactive) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: classes,
				style,
				title,
				"aria-pressed": pressed,
				onClick,
				children
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: classes,
				style,
				title,
				children
			});
		}
		//#endregion
		//#region src/client/TeamManagement.tsx
		const resultsKey = (sprint) => "team-results:" + sprint;
		function isDirectory(value) {
			const data = value;
			return Boolean(data && Array.isArray(data.sprints) && Array.isArray(data.users) && data.sprints.every((row) => row && typeof row.sprintId === "string" && typeof row.name === "string") && data.users.every((row) => row && typeof row.username === "string" && typeof row.name === "string"));
		}
		function isResults(value) {
			if (!value || typeof value !== "object" || Array.isArray(value) || Object.keys(value).length > 1e3) return false;
			return Object.values(value).every((row) => row && typeof row.truncated === "boolean" && Array.isArray(row.items) && row.items.length <= 2e4 && row.items.every((item) => item && typeof item.itemKey === "string" && typeof item.title === "string" && typeof item.itemType === "string" && typeof item.status === "string" && (item.storyPoints === null || Number.isFinite(item.storyPoints)) && (item.periodDays === null || Number.isFinite(item.periodDays))));
		}
		const LEGACY_TEAM_KEY = "taskboard.tomatoStoryTeam.v1";
		const TEAMS_KEY = "taskboard.tomatoStoryTeams.v2";
		const SPRINT_KEY = "taskboard.tomatoStorySprint.v1";
		const OWNER_KEY = "taskboard.tomatoStoryOwner.v1";
		const colors = [
			"#007aff",
			"#34c759",
			"#ff9500",
			"#5856d6",
			"#ff2d55",
			"#30b0c7",
			"#af52de",
			"#ffcc00"
		];
		const number = (value) => new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 4 }).format(value);
		const metricValue = (item, metric) => (metric === "days" ? item.periodDays : item.storyPoints) ?? 0;
		const total = (items, metric) => items.reduce((sum, item) => sum + metricValue(item, metric), 0);
		const savedValue = (key, fallback) => {
			try {
				return localStorage.getItem(key) || fallback;
			} catch {
				return fallback;
			}
		};
		const teamId = () => `team-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
		async function json(url, signal) {
			const response = await fetch(url, {
				signal: signal ?? null,
				cache: "no-store",
				headers: {
					accept: "application/json",
					"cache-control": "no-cache"
				}
			});
			const text = await response.text();
			let body;
			try {
				body = text ? JSON.parse(text) : {};
			} catch {
				throw new Error(response.status === 404 || text.trim() === "not found" ? "迭代故事点接口尚未加载，请完全重启 DSH Desktop" : `服务返回了无法识别的内容 (${response.status})`);
			}
			if (!response.ok) throw new Error(typeof body.error === "string" ? body.error : `请求失败 (${response.status})`);
			return body;
		}
		function readTeams() {
			try {
				const saved = JSON.parse(localStorage.getItem(TEAMS_KEY) ?? "[]");
				if (Array.isArray(saved) && saved.length) return saved.flatMap((value) => value && typeof value === "object" ? [{
					id: String(value.id),
					name: String(value.name),
					members: Array.isArray(value.members) ? [...new Set(value.members)] : []
				}] : []);
				const legacy = JSON.parse(localStorage.getItem(LEGACY_TEAM_KEY) ?? "[]");
				return Array.isArray(legacy) && legacy.length ? [{
					id: "team-default",
					name: "默认团队",
					members: legacy.filter((value) => typeof value === "string")
				}] : [];
			} catch {
				return [];
			}
		}
		function TeamManagement({ toolbarTarget, onOpenItem, active: visible = true }) {
			const [metric, setMetric] = (0, react.useState)(() => savedValue("taskboard.tomatoTeamMetric.v1", "days") === "points" ? "points" : "days");
			const unitLabel = metric === "days" ? "人天" : "SP";
			(0, react.useEffect)(() => {
				try {
					localStorage.setItem("taskboard.tomatoTeamMetric.v1", metric);
				} catch {}
			}, [metric]);
			const [cachedDirectory] = (0, react.useState)(() => readViewCache("team-directory", isDirectory));
			const [sprints, setSprints] = (0, react.useState)(cachedDirectory?.sprints ?? []);
			const [users, setUsers] = (0, react.useState)(cachedDirectory?.users ?? []);
			const [sprint, setSprint] = (0, react.useState)(() => savedValue(SPRINT_KEY, ""));
			const [owner, setOwner] = (0, react.useState)(() => savedValue(OWNER_KEY, "currentUser()"));
			const [teams, setTeams] = (0, react.useState)(readTeams);
			const [openTeamId, setOpenTeamId] = (0, react.useState)(() => readTeams()[0]?.id ?? "");
			const [teamDraft, setTeamDraft] = (0, react.useState)("");
			const [teamEditor, setTeamEditor] = (0, react.useState)(null);
			const [addingTeamId, setAddingTeamId] = (0, react.useState)("");
			const addPeopleRef = (0, react.useRef)(null);
			const addPeopleInputRef = (0, react.useRef)(null);
			const [search, setSearch] = (0, react.useState)("");
			const [results, setResults] = (0, react.useState)(() => readViewCache(resultsKey(sprint), isResults) ?? {});
			const [errors, setErrors] = (0, react.useState)({});
			const [directoryError, setDirectoryError] = (0, react.useState)("");
			const [directoryLoading, setDirectoryLoading] = (0, react.useState)(!cachedDirectory);
			const [version, setVersion] = (0, react.useState)(0);
			const [directoryVersion, setDirectoryVersion] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				if (!visible) return;
				const controller = new AbortController();
				setDirectoryLoading(!sprints.length);
				setDirectoryError("");
				Promise.all([json("/api/tomato-board/sprints", controller.signal), json("/api/tomato-board/filters", controller.signal)]).then(([data, directory]) => {
					if (controller.signal.aborted) return;
					const sorted = [...data.sprints].sort((a, b) => (b.startDate ?? "").localeCompare(a.startDate ?? ""));
					setSprints(sorted);
					setUsers(directory.users);
					writeViewCache("team-directory", {
						sprints: sorted,
						users: directory.users
					});
					setSprint((current) => sorted.some((value) => value.sprintId === current) ? current : sorted[0]?.sprintId || "");
				}).catch((error) => {
					if (!controller.signal.aborted) setDirectoryError(error.message);
				}).finally(() => {
					if (!controller.signal.aborted) setDirectoryLoading(false);
				});
				return () => controller.abort();
			}, [directoryVersion, visible]);
			(0, react.useEffect)(() => {
				try {
					localStorage.setItem(TEAMS_KEY, JSON.stringify(teams));
				} catch {}
			}, [teams]);
			(0, react.useEffect)(() => {
				if (sprint) try {
					localStorage.setItem(SPRINT_KEY, sprint);
				} catch {}
			}, [sprint]);
			(0, react.useEffect)(() => {
				try {
					localStorage.setItem(OWNER_KEY, owner);
				} catch {}
			}, [owner]);
			const openMembers = teams.find((team) => team.id === openTeamId)?.members ?? [];
			const ownersKey = JSON.stringify([...new Set([owner, ...openMembers])].sort());
			const resultScope = (0, react.useRef)("");
			const completedOwners = (0, react.useRef)(/* @__PURE__ */ new Set());
			(0, react.useEffect)(() => {
				if (!visible) {
					completedOwners.current.clear();
					return;
				}
				if (directoryLoading || !sprint) return;
				const scope = JSON.stringify([sprint, version]);
				if (resultScope.current !== scope) {
					const previousSprint = resultScope.current ? JSON.parse(resultScope.current)[0] : sprint;
					resultScope.current = scope;
					completedOwners.current.clear();
					if (previousSprint !== sprint) setResults(readViewCache(resultsKey(sprint), isResults) ?? {});
					setErrors({});
				}
				const controller = new AbortController();
				const owners = JSON.parse(ownersKey).filter((username) => !completedOwners.current.has(username));
				const worker = async () => {
					while (owners.length && !controller.signal.aborted) {
						const username = owners.shift();
						try {
							const data = await json("/api/tomato-board/team-management?" + new URLSearchParams({
								sprint,
								assignee: username,
								refresh: String(version)
							}), controller.signal);
							if (!controller.signal.aborted) {
								completedOwners.current.add(username);
								const cached = readViewCache(resultsKey(sprint), isResults) ?? {};
								writeViewCache(resultsKey(sprint), {
									...cached,
									[username]: data
								});
								setResults((current) => ({
									...current,
									[username]: data
								}));
								setErrors((current) => {
									const next = { ...current };
									delete next[username];
									return next;
								});
							}
						} catch (error) {
							if (!controller.signal.aborted) {
								completedOwners.current.add(username);
								setErrors((current) => ({
									...current,
									[username]: error instanceof Error ? error.message : String(error)
								}));
							}
						}
					}
				};
				Promise.all([
					worker(),
					worker(),
					worker()
				]);
				return () => controller.abort();
			}, [
				directoryLoading,
				sprint,
				ownersKey,
				version,
				visible
			]);
			const personal = results[owner];
			const items = (0, react.useMemo)(() => [...personal?.items ?? []].sort((a, b) => metricValue(b, metric) - metricValue(a, metric) || a.itemKey.localeCompare(b.itemKey)), [personal, metric]);
			const sum = total(items, metric);
			const slices = items.filter((item) => metricValue(item, metric) > 0);
			let offset = 0;
			const gradient = slices.map((item, index) => {
				const start = offset;
				offset += metricValue(item, metric) / sum * 100;
				return `${colors[index % colors.length]} ${start}% ${offset}%`;
			}).join(", ");
			const userName = (username) => username === "currentUser()" ? "我" : users.find((user) => user.username === username)?.name ?? username;
			const selectedSprint = sprints.find((value) => value.sprintId === sprint);
			const toggleTeam = (id) => {
				setOpenTeamId((current) => current === id ? "" : id);
				setAddingTeamId("");
				setTeamEditor(null);
			};
			const ranking = openMembers.map((username) => ({
				username,
				result: results[username],
				points: total(results[username]?.items ?? [], metric)
			})).sort((a, b) => Number(Boolean(b.result)) - Number(Boolean(a.result)) || b.points - a.points || a.username.localeCompare(b.username));
			const max = Math.max(1, ...ranking.map((row) => row.points));
			const available = users.filter((user) => !openMembers.includes(user.username) && `${user.name} ${user.username}`.toLowerCase().includes(search.toLowerCase()));
			const submitTeam = () => {
				const name = teamDraft.trim();
				if (!name || !teamEditor) return;
				if (teamEditor.mode === "create") {
					const team = {
						id: teamId(),
						name,
						members: []
					};
					setTeams((current) => [...current, team]);
					setOpenTeamId(team.id);
				} else setTeams((current) => current.map((team) => team.id === teamEditor.id ? {
					...team,
					name
				} : team));
				setTeamDraft("");
				setTeamEditor(null);
			};
			const deleteTeam = (id) => {
				setTeams((current) => current.filter((team) => team.id !== id));
				if (openTeamId === id) setOpenTeamId("");
			};
			const updateMembers = (id, updater) => setTeams((current) => current.map((team) => team.id === id ? {
				...team,
				members: updater(team.members)
			} : team));
			(0, react.useEffect)(() => {
				if (!addingTeamId) return;
				const close = (event) => {
					if (event.target instanceof Node && !addPeopleRef.current?.contains(event.target)) {
						setAddingTeamId("");
						setSearch("");
					}
				};
				document.addEventListener("pointerdown", close, true);
				requestAnimationFrame(() => addPeopleInputRef.current?.focus());
				return () => document.removeEventListener("pointerdown", close, true);
			}, [addingTeamId]);
			(0, react.useEffect)(() => {
				if (!visible) return;
				toolbarTarget(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: team_management_module_css_default.headerControls,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "迭代" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
						"aria-label": "选择迭代",
						value: sprint,
						disabled: directoryLoading,
						onChange: (event) => {
							setSprint(event.target.value);
							setResults(readViewCache(resultsKey(event.target.value), isResults) ?? {});
							setErrors({});
						},
						children: [!sprints.length && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "",
							children: directoryLoading ? "正在读取迭代…" : "暂无迭代"
						}), sprints.map((value) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
							value: value.sprintId,
							children: [
								value.name,
								" · ",
								value.workspaceKey,
								value.status === "completed" ? "（已结束）" : ""
							]
						}, value.sprintId))]
					})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "toolbar",
						size: "sm",
						className: team_management_module_css_default.headerIconButton,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, {}),
						title: "刷新",
						"aria-label": "刷新团队统计",
						onClick: () => {
							setErrors({});
							setVersion((value) => value + 1);
							if (directoryError || !sprints.length) setDirectoryVersion((value) => value + 1);
						}
					})]
				}));
				return () => toolbarTarget(null);
			}, [
				directoryError,
				directoryLoading,
				sprint,
				sprints,
				toolbarTarget,
				visible
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: team_management_module_css_default.page,
				children: [
					directoryError && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: team_management_module_css_default.error,
						children: [directoryError, "，请点击刷新重试。"]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: team_management_module_css_default.metricToolbar,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: selectedSprint ? `${teamDate(selectedSprint.startDate)} — ${teamDate(selectedSprint.endDate)}` : "请选择迭代" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							role: "group",
							"aria-label": "统计指标",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": metric === "days",
								onClick: () => setMetric("days"),
								children: "Task 人天"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": metric === "points",
								onClick: () => setMetric("points"),
								children: "需求故事点"
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: team_management_module_css_default.columns,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: team_management_module_css_default.panel,
							"aria-label": "个人迭代投入",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: team_management_module_css_default.panelHeader,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "个人分布" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
									"aria-label": "选择个人负责人",
									value: owner,
									onChange: (event) => setOwner(event.target.value),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
										value: "currentUser()",
										children: "我负责的"
									}), users.map((user) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
										value: user.username,
										children: [
											user.name,
											" · ",
											user.username
										]
									}, user.username))]
								})]
							}), errors[owner] && !personal ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: team_management_module_css_default.error,
								children: errors[owner]
							}) : !personal ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: team_management_module_css_default.empty,
								children: sprint ? "正在读取个人迭代投入…" : "请选择迭代"
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: team_management_module_css_default.summary,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: team_management_module_css_default.eyebrow,
											children: metric === "days" ? "迭代内 Task 计划投入" : "需求故事点"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: team_management_module_css_default.total,
											children: [number(sum), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [" ", unitLabel] })]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: team_management_module_css_default.secondaryMetric,
											children: metric === "days" ? `需求 ${number(total(items, "points"))} SP` : `Task ${number(total(items, "days"))} 人天`
										})
									] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: team_management_module_css_default.pie,
										style: { background: gradient ? `conic-gradient(${gradient})` : void 0 },
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: slices.length }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "项占比" })] })
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: team_management_module_css_default.listHeading,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", { children: "需求与 Task" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [items.length, " 项"] })]
								}),
								!items.length && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: team_management_module_css_default.empty,
									children: "该负责人在本迭代暂无事项。"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: items.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: team_management_module_css_default.item,
									role: "button",
									tabIndex: 0,
									"aria-label": `打开 ${item.itemKey} 的对话`,
									onClick: () => onOpenItem(item),
									onKeyDown: (event) => {
										if (event.key === "Enter" || event.key === " ") {
											event.preventDefault();
											onOpenItem(item);
										}
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: team_management_module_css_default.dot,
											style: { background: metricValue(item, metric) > 0 ? colors[slices.indexOf(item) % colors.length] : "var(--dsw-alias-border-l2, #ddd)" }
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: team_management_module_css_default.itemText,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: team_management_module_css_default.itemTitle,
													children: item.title
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: item.itemKey }),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, { children: item.itemType === "Task" ? "Task" : "需求" }),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, { children: item.status }),
												item.plannedStart && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
													item.plannedStart,
													" — ",
													item.plannedEnd
												] })
											]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
											className: team_management_module_css_default.itemPoints,
											children: item.itemType === "Task" ? item.periodDays === null ? "未估算" : `${number(item.periodDays)} 人天` : item.storyPoints === null ? "未估点" : `${number(item.storyPoints)} SP`
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, {
											itemKey: item.itemKey,
											tomatoUrl: item.tomatoUrl
										})
									]
								}, item.itemKey)) })
							] })]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: team_management_module_css_default.panel,
							"aria-label": "团队迭代投入",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: team_management_module_css_default.teamsHeader,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "团队分布" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										className: team_management_module_css_default.addTeamButton,
										"aria-label": "创建团队",
										title: "创建团队",
										onClick: () => {
											setTeamEditor({ mode: "create" });
											setTeamDraft("");
										},
										style: {
											display: "inline-flex",
											alignItems: "center",
											gap: 5
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlus, { size: 13 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "创建团队" })]
									})]
								}),
								teamEditor?.mode === "create" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
									className: team_management_module_css_default.teamEditor,
									onSubmit: (event) => {
										event.preventDefault();
										submitTeam();
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											autoFocus: true,
											placeholder: "团队名称",
											value: teamDraft,
											onChange: (event) => setTeamDraft(event.target.value)
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setTeamEditor(null),
											children: "取消"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "submit",
											children: "创建"
										})
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: team_management_module_css_default.teamAccordions,
									children: teams.map((team) => {
										const open = openTeamId === team.id;
										const rows = open ? ranking : [];
										return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
											className: team_management_module_css_default.teamAccordion,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: team_management_module_css_default.teamAccordionHeader,
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
															className: team_management_module_css_default.teamToggle,
															"aria-expanded": open,
															onClick: () => toggleTeam(team.id),
															children: [
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: team_management_module_css_default.chevron,
																	children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronRight, { size: 14 })
																}),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: team.name }),
																/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [team.members.length, " 人"] })
															]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
															className: team_management_module_css_default.renameTeam,
															"aria-label": `改名 ${team.name}`,
															title: "改名",
															onClick: () => {
																setTeamEditor({
																	mode: "rename",
																	id: team.id
																});
																setTeamDraft(team.name);
																setOpenTeamId(team.id);
															},
															children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEdit, { size: 13 })
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
															className: team_management_module_css_default.teamRowActions,
															children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																"aria-label": `删除 ${team.name}`,
																title: "删除",
																onClick: () => deleteTeam(team.id),
																children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTrash, { size: 13 })
															})
														})
													]
												}),
												teamEditor?.mode === "rename" && teamEditor.id === team.id && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
													className: team_management_module_css_default.teamEditor,
													onSubmit: (event) => {
														event.preventDefault();
														submitTeam();
													},
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
															autoFocus: true,
															value: teamDraft,
															onChange: (event) => setTeamDraft(event.target.value)
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setTeamEditor(null),
															children: "取消"
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
															type: "submit",
															children: "保存"
														})
													]
												}),
												open && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: team_management_module_css_default.teamBody,
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: team_management_module_css_default.teamBodyToolbar,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: team.members.length ? "成员迭代投入" : "暂无成员" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																ref: addingTeamId === team.id ? addPeopleRef : void 0,
																className: team_management_module_css_default.addPeopleRoot,
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
																	className: team_management_module_css_default.smallAddButton,
																	onClick: () => setAddingTeamId((current) => current === team.id ? "" : team.id),
																	style: {
																		display: "inline-flex",
																		alignItems: "center",
																		gap: 4
																	},
																	children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlus, { size: 12 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "添加成员" })]
																}), addingTeamId === team.id && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																	className: team_management_module_css_default.addPeople,
																	role: "dialog",
																	children: [
																		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																			className: team_management_module_css_default.addPeopleTitle,
																			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: "添加成员" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																				onClick: () => setAddingTeamId(""),
																				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClearX, { size: 13 })
																			})]
																		}),
																		/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																			ref: addPeopleInputRef,
																			value: search,
																			onChange: (event) => setSearch(event.target.value),
																			placeholder: "搜索姓名或用户名…"
																		}),
																		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [available.map((user) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
																			onClick: () => {
																				updateMembers(team.id, (current) => [...current, user.username]);
																				setAddingTeamId("");
																				setSearch("");
																			},
																			children: [
																				user.name,
																				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: user.username }),
																				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlus, { size: 13 })
																			]
																		}, user.username)), !available.length && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "没有可添加的成员" })] })
																	]
																})]
															})]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
															className: team_management_module_css_default.ranking,
															children: rows.map((row, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
																className: team_management_module_css_default.rankRow,
																children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																	className: team_management_module_css_default.memberRow,
																	children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
																		className: team_management_module_css_default.rankLabel,
																		"aria-pressed": owner === row.username,
																		onClick: () => setOwner(row.username),
																		children: [
																			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
																				className: team_management_module_css_default.rankFill,
																				style: { width: `${row.points / max * 100}%` }
																			}),
																			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																				className: team_management_module_css_default.rankIndex,
																				children: String(index + 1).padStart(2, "0")
																			}),
																			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																				className: team_management_module_css_default.memberAvatar,
																				children: userName(row.username).slice(0, 1)
																			}),
																			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
																				className: team_management_module_css_default.memberIdentity,
																				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: userName(row.username) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: row.result ? `${row.result.items.filter((item) => item.itemType !== "Task").length} 个需求 · ${row.result.items.filter((item) => item.itemType === "Task").length} 个 Task` : errors[row.username] ? "读取失败" : "读取中…" })]
																			}),
																			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: row.result ? `${number(row.points)} ${unitLabel}` : "—" })
																		]
																	}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																		className: team_management_module_css_default.removeMember,
																		"aria-label": `移除 ${userName(row.username)}`,
																		title: "移除成员",
																		onClick: () => updateMembers(team.id, (current) => current.filter((value) => value !== row.username)),
																		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClearX, { size: 12 })
																	})]
																})
															}, row.username))
														}),
														!team.members.length && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
															className: team_management_module_css_default.teamBodyEmpty,
															children: "添加成员后查看迭代投入分布"
														})
													]
												})
											]
										}, team.id);
									})
								}),
								!teams.length && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: team_management_module_css_default.empty,
									children: "点击右上角「创建团队」开始管理。"
								})
							]
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/worktime-model.ts
		/** A Task may cover several ranges even though its record belongs to the first. */
		function unitHasCreatedTasks(unit, units) {
			return units.some((owner) => owner.itemKey === unit.itemKey && owner.tasks.some((task) => task.status === "created" && task.start <= unit.end && task.end >= unit.start));
		}
		/** Render an in-flight change without modifying the last server snapshot. */
		function applyTaskChange(tasks, change) {
			if (!change) return tasks;
			return tasks.flatMap((task) => {
				if (task.itemKey !== change.itemKey) return [task];
				if (change.action === "delete") return [];
				const next = {
					...task,
					start: change.start,
					end: change.end
				};
				delete next.allocationSlots;
				return [next];
			});
		}
		/** Join touching ranges without changing any Task dates or creation records. */
		function mergeRequirementRanges(units, itemKey, preserveAllocated = false) {
			const group = units.filter((unit) => unit.itemKey === itemKey).sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id));
			const merged = [];
			for (const unit of group) {
				const previous = merged.at(-1);
				const locked = preserveAllocated && previous && (unitHasCreatedTasks(unit, units) || unitHasCreatedTasks(previous, units) || unit.tasks.some((task) => task.status !== "pending") || previous.tasks.some((task) => task.status !== "pending"));
				if (previous && !locked && unit.start <= addDays(previous.end, 1)) merged[merged.length - 1] = {
					...previous,
					end: previous.end > unit.end ? previous.end : unit.end,
					tasks: [...previous.tasks, ...unit.tasks],
					revision: Math.max(previous.revision, unit.revision) + 1,
					updatedAt: previous.updatedAt > unit.updatedAt ? previous.updatedAt : unit.updatedAt,
					assignees: [...new Set([...previous.assignees ?? [], ...unit.assignees ?? []])],
					cost: previous.cost || unit.cost || "",
					team: previous.team || unit.team || "",
					category: previous.category || unit.category || ""
				};
				else merged.push(unit);
			}
			const survivors = new Map(merged.map((unit) => [unit.id, unit]));
			return units.flatMap((unit) => unit.itemKey !== itemKey ? [unit] : survivors.has(unit.id) ? [survivors.get(unit.id)] : []);
		}
		/** Change one range, then merge its continuous neighbours; Task dates stay unchanged. */
		function applyRequirementChange(units, change) {
			if (!change) return units;
			const active = units.find((unit) => unit.id === change.id);
			if (!active) return units;
			return mergeRequirementRanges(units.map((unit) => {
				if (change.action === "resize") return unit.id === change.id ? {
					...unit,
					start: change.start,
					end: change.end
				} : unit;
				if (unit.id !== change.id) return unit;
				return {
					...unit,
					start: addDays(unit.start, change.delta),
					end: addDays(unit.end, change.delta)
				};
			}), active.itemKey);
		}
		/** Use calendar dates across week boundaries for both the drag preview and its saved result. */
		function calendarDragAllowed(active, edge, target) {
			return edge === "move" || (edge === "start" ? target <= active.end : target >= active.start);
		}
		function calendarDragRanges(ranges, active, anchor, edge, target) {
			if (!calendarDragAllowed(active, edge, target)) return [{
				start: active.start,
				end: active.end
			}];
			if (edge === "start") return [{
				start: target,
				end: active.end
			}];
			if (edge === "end") return [{
				start: active.start,
				end: target
			}];
			const delta = Math.round((Date.parse(`${target}T12:00:00Z`) - Date.parse(`${anchor}T12:00:00Z`)) / 864e5);
			return ranges.map((range) => ({
				start: addDays(range.start, delta),
				end: addDays(range.end, delta)
			}));
		}
		/** Explicit half-day stepping: an empty input always becomes 0.5 on the first plus. */
		function stepHalfDays(value, direction) {
			const parsed = Number(value);
			const current = value.trim() && Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
			const aligned = Math.round(current * 2) / 2;
			const next = Math.max(0, Math.round((aligned + direction * .5) * 2) / 2);
			return next ? String(next) : "";
		}
		/** Format a browser-local calendar date without UTC conversion. */
		function dateKey(date) {
			return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
		}
		/** Add calendar days using local noon to avoid daylight-saving midnight gaps. */
		function addDays(value, days) {
			const date = /* @__PURE__ */ new Date(`${value}T12:00:00`);
			date.setDate(date.getDate() + days);
			return dateKey(date);
		}
		/** Inclusive, bounded dates; rejects invalid or reversed selections. */
		function datesBetween(start, end) {
			const valid = (s) => /^\d{4}-\d{2}-\d{2}$/u.test(s) && dateKey(/* @__PURE__ */ new Date(`${s}T12:00:00`)) === s;
			if (!valid(start) || !valid(end) || end < start) throw new Error("请选择有效的连续日期");
			const dates = [];
			for (let day = start; day <= end; day = addDays(day, 1)) {
				if (dates.length >= 366) throw new Error("一次安排最多 366 天");
				dates.push(day);
			}
			return dates;
		}
		/** The five-week view starts two Saturdays before the anchor's week. */
		function calendarStart(anchor) {
			return addDays(anchor, -(((/* @__PURE__ */ new Date(`${anchor}T12:00:00`)).getDay() + 1) % 7) - 14);
		}
		/** Generate descriptive editable titles from the requirement and phase. */
		function taskTitle(story, stage) {
			const subject = story.replace(/^[【\[].*?[】\]]\s*/u, "").replace(/[-—]\s*(前端|后端)\s*$/u, "").trim();
			const capability = subject.replace(/支持/u, "的");
			switch (stage) {
				case "understand": return `梳理${capability}需求与现有项目实现`;
				case "design": return `设计${capability}的技术方案与实现路径`;
				case "develop": return `实现${capability}能力并完成集成`;
				case "verify": return `验证${capability}功能与边界场景`;
				case "bugfix": return `定位并修复${subject}相关问题`;
				default: throw new Error("未知任务阶段");
			}
		}
		/** Every planned date of one requirement, de-duplicated and chronological. */
		function unitDates(units) {
			const dates = /* @__PURE__ */ new Set();
			for (const unit of units) for (const day of datesBetween(unit.start, unit.end)) dates.add(day);
			return [...dates].sort();
		}
		/** Recover old allocations once, and retain exact half-day dates for subsequent batches. */
		function plannedTaskSlots(dates, tasks) {
			const used = /* @__PURE__ */ new Map();
			const seen = /* @__PURE__ */ new Set();
			const allocations = /* @__PURE__ */ new Map();
			const confirmed = tasks.filter((task) => task.status === "created").sort((a, b) => a.end.localeCompare(b.end) || b.start.localeCompare(a.start));
			const reserve = (day) => used.set(day, (used.get(day) ?? 0) + 1);
			for (const task of confirmed) {
				if (task.itemKey && seen.has(task.itemKey)) continue;
				if (!task.allocationSlots || task.allocationSlots.length !== Math.round(task.days * 2) || task.allocationSlots.some((day) => day < task.start || day > task.end)) continue;
				allocations.set(task, [...task.allocationSlots]);
				task.allocationSlots.forEach(reserve);
				if (task.itemKey) seen.add(task.itemKey);
			}
			for (const task of confirmed) {
				if (allocations.has(task)) continue;
				if (task.itemKey && seen.has(task.itemKey)) continue;
				if (task.itemKey) seen.add(task.itemKey);
				let remaining = Math.ceil(task.days * 2 - 1e-8);
				if (!Number.isSafeInteger(remaining) || remaining <= 0) throw new Error("已有 Task 的人天无效，请先核对");
				const slots = [];
				const relevant = dates.filter((day) => day >= task.start && day <= task.end);
				const candidates = [...relevant, ...datesBetween(task.start, task.end).filter((day) => !relevant.includes(day))];
				for (const day of candidates) {
					const taken = Math.min(remaining, Math.max(0, 2 - (used.get(day) ?? 0)));
					used.set(day, (used.get(day) ?? 0) + taken);
					slots.push(...Array(taken).fill(day));
					remaining -= taken;
					if (!remaining) break;
				}
				allocations.set(task, slots.sort());
			}
			return allocations;
		}
		/** Remaining half-day slots; the wider context recovers legacy multi-range Tasks. */
		function availableWorktimeSlots(dates, tasks, contextDates = dates) {
			const used = /* @__PURE__ */ new Map();
			for (const slots of plannedTaskSlots(contextDates, tasks).values()) for (const day of slots) used.set(day, (used.get(day) ?? 0) + 1);
			return [...new Set(dates)].sort().flatMap((day) => Array(Math.max(0, 2 - (used.get(day) ?? 0))).fill(day));
		}
		//#endregion
		//#region src/client/worktime-locale.ts
		/** Chinese worktime copy, kept separate from rendering and wire discriminants. */
		const worktimeText = {
			switchUser: "切换用户",
			currentUser: "我（当前登录用户）",
			readOnlyView: "只读",
			title: "任务日历",
			previous: "前一周",
			next: "后一周",
			today: "回到本周",
			refresh: "刷新记录",
			personDays: "人天",
			days: "天",
			decreaseHalfDay: "减少 0.5 人天",
			increaseHalfDay: "增加 0.5 人天",
			cancel: "取消",
			save: "保存",
			saving: "正在保存…",
			request: "需求安排",
			task: "Task",
			pending: "待创建",
			created: "已创建",
			uncertain: "结果待核对",
			pickTitle: "选择需求",
			confirmPick: "确定",
			range: "时间段",
			addRange: "＋ 添加时间段",
			deleteRange: "删除",
			rangeDeleteHint: "只移除本地时间段，番茄需求和 Task 保留",
			confirmDelete: "确认移入回收站",
			rangeEmpty: "没有可保存的时间段改动",
			rangeIncomplete: "请填写完整的时间段（开始与结束日期）",
			rangeInvalid: "时间段的结束日期不能早于开始日期",
			rangeHint: "时间段可增删；删除仅移除本地排期，不影响番茄需求和 Task。",
			taskBusy: "当前为只读视图或正在保存，请稍后操作",
			taskDeleted: "Task 已移入番茄回收站，需求安排已保留",
			taskMoved: "Task 计划日期已同步到番茄",
			deleteTask: "删除 Task",
			saveTaskDates: "保存计划日期",
			taskMoveHint: "可拖动日历上的 Task 改期，也可在此修改计划起止日期；实际工时和人天保持不变。",
			taskDeleteHint: "确认后此 Task 及其全部后代将移入番茄回收站，需求安排保留。",
			invalidDrag: "不可放置：开始日期不能晚于结束日期",
			previewRange: "预览日期范围",
			requirementSaved: "需求时间段及包含的 Task 计划日期已保存",
			resizeStart: "拖动调整开始日期",
			resizeEnd: "拖动调整结束日期",
			taskSyncing: "日历已更新，正在后台同步…",
			taskRolledBack: "同步未完成，已恢复原来的日历显示",
			start: "开始日期",
			end: "结束日期",
			saveRanges: "保存时间段",
			edit: "工时分配",
			editHint: "每个阶段创建一个直属 Task。标题已结合需求润色，可直接修改。",
			unallocated: "剩余未分配",
			overAllocate: "阶段合计不能超过剩余可分配人天",
			project: "所属项目",
			owner: "Task 负责人",
			team: "所属团队",
			cost: "工时成本归属",
			category: "任务分类",
			sprint: "所属迭代",
			sprintEmpty: "需求未设置迭代",
			testCategory: "测试任务分类",
			categoryLoading: "正在按工时成本归属读取任务分类…",
			placeholder: "请选择",
			loading: "正在读取…",
			stages: "阶段与投入",
			stage: "阶段",
			taskTitle: "Task 标题",
			total: "阶段合计",
			create: "确认并创建 Task",
			creating: "正在创建并核对…",
			createdAllocation: "已分配投入",
			currentCapacity: "本次可分配",
			currentStages: "本次阶段与投入",
			skippedFields: "未写入番茄的字段",
			splitHint: "仅填写需要的阶段，留空的阶段不会创建。每个阶段至少 0.5 人天、按 0.5 递增，合计不能超过剩余可分配人天。",
			locked: "已有 Task 会保留；拖拽扩长时间段后，可以继续分配剩余人天。",
			readFailed: "读取失败",
			hostStale: "工时服务仍是旧版本，请退出并重新打开 DSH 后重试",
			close: "关闭",
			saved: "安排已保存",
			createdMessage: "Task 已创建并核对",
			duplicate: "该需求在相同日期已有安排，已打开原记录",
			historyFailed: "番茄历史 Task 读取失败，本地安排仍保留",
			view: "在番茄中查看",
			taskHistory: "番茄历史 Task",
			dateSelection: "选择日期",
			dayPickHint: "点击某天，或拖动连续几天，即可为该需求安排工时",
			stageLabels: {
				understand: "需求与项目理解",
				design: "方案设计",
				develop: "功能开发",
				verify: "联调与验证",
				bugfix: "Bug 修复"
			},
			weekdays: [
				"周六",
				"周日",
				"周一",
				"周二",
				"周三",
				"周四",
				"周五"
			]
		};
		//#endregion
		//#region src/client/AssigneePicker.tsx
		/** Shared searchable assignee picker used by the board and worktime pages. */
		function AssigneePicker({ users, value, onChange, label = "负责人", className, currentUserName = "我负责的", ariaLabel }) {
			const rootRef = (0, react.useRef)(null);
			const [open, setOpen] = (0, react.useState)(false);
			const [query, setQuery] = (0, react.useState)("");
			const options = (0, react.useMemo)(() => [{
				username: "currentUser()",
				name: currentUserName
			}, ...users.filter((user) => user.username !== "currentUser()")], [users, currentUserName]);
			const selected = options.find((option) => option.username === value) ?? options[0];
			const needle = query.trim().toLowerCase();
			const filtered = needle ? options.filter((option) => `${option.name} ${option.username}`.toLowerCase().includes(needle)) : options;
			(0, react.useEffect)(() => {
				if (!open) return;
				const close = (event) => {
					if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
				};
				document.addEventListener("pointerdown", close, true);
				return () => document.removeEventListener("pointerdown", close, true);
			}, [open]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: [tomato_board_module_css_default.assigneeFilter, className].filter(Boolean).join(" "),
				children: [label ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label }) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref: rootRef,
					className: tomato_board_module_css_default.assigneePicker,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "outline",
						size: "sm",
						className: tomato_board_module_css_default.assigneeTrigger,
						"aria-label": ariaLabel,
						"aria-haspopup": "listbox",
						"aria-expanded": open,
						onClick: () => {
							setOpen((current) => !current);
							setQuery("");
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: selected?.name ?? value }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronDown, {})]
					}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: tomato_board_module_css_default.assigneeDropdown,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							autoFocus: true,
							type: "search",
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "搜索昵称或用户名…",
							"aria-label": "搜索负责人"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							role: "listbox",
							"aria-label": "负责人",
							children: [filtered.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "option",
								"aria-selected": option.username === value,
								onClick: () => {
									onChange(option.username);
									setOpen(false);
									setQuery("");
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: option.name }), option.name !== option.username && option.username !== "currentUser()" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: option.username }) : null]
							}, option.username)), filtered.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "没有匹配的负责人" }) : null]
						})]
					}) : null]
				})]
			});
		}
		//#endregion
		//#region \0dsh-css:/Users/gengfeng/dsh-tomato-board/plugins/tomato-board/src/client/worktime.module.css.mjs
		const css = "._9MUeuG_page{--wt-accent:var(--dsw-alias-state-business-primary,#007aff);--wt-task:var(--dsw-alias-state-success-primary,#5856d6);--wt-line:color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 88%, transparent);--wt-bg:var(--dsw-alias-bg-layer-1,#fff);--wt-text:var(--dsw-alias-label-primary,#1d1d1f);--wt-muted:var(--dsw-alias-label-secondary,#6e6e73);--wt-spring:cubic-bezier(.22, 1, .36, 1);color:var(--wt-text);box-sizing:border-box;flex-direction:column;flex:1 1 0;min-height:0;padding:12px 18px 16px;display:flex;overflow:hidden}._9MUeuG_toolbar{flex:none;justify-content:space-between;align-items:center;gap:12px;width:100%;max-width:1480px;margin:0 auto 10px;display:flex}._9MUeuG_period{flex-wrap:wrap;align-items:center;gap:14px;display:flex}._9MUeuG_toolbar h2{font-variant-numeric:tabular-nums;letter-spacing:-.03em;margin:0;font-size:18px;font-weight:650;line-height:1.3}._9MUeuG_toolbar h2>span{color:var(--wt-muted);padding:0 6px;font-weight:400}._9MUeuG_page button,._9MUeuG_form button{cursor:pointer;font:inherit}._9MUeuG_navigation{flex-wrap:wrap;align-items:center;gap:7px;display:flex}._9MUeuG_navSegment{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 92%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 90%, transparent);border-radius:9px;align-items:center;height:30px;display:inline-flex;overflow:hidden;box-shadow:0 1px 2px #00000008}._9MUeuG_navSegmentBtn{border:0;border-right:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 90%, transparent);min-width:30px;height:100%;color:var(--dsw-alias-label-primary,#1d1d1f);cursor:pointer;transition:background .15s var(--wt-spring);background:0 0;justify-content:center;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:inline-flex}._9MUeuG_navSegmentBtn:last-child{border-right:0}._9MUeuG_navSegmentBtn:hover{background:var(--dsw-alias-interactive-bg-hover,#7676801f)}._9MUeuG_navIconBtn{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 92%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 90%, transparent);width:30px;height:30px;color:var(--dsw-alias-label-secondary,#6e6e73);transition:background .15s var(--wt-spring), color .15s var(--wt-spring), transform .11s var(--wt-spring);border-radius:9px;place-items:center;padding:0;display:inline-grid;box-shadow:0 1px 2px #00000008}._9MUeuG_navIconBtn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,#7676801f);color:var(--dsw-alias-label-primary,#1d1d1f)}._9MUeuG_navIconBtn:disabled{opacity:.45;cursor:wait}._9MUeuG_reportCta{background:var(--dsw-alias-state-business-primary,#007aff);color:#fff;letter-spacing:-.01em;height:30px;box-shadow:0 2px 8px color-mix(in srgb, var(--dsw-alias-state-business-primary,#007aff) 30%, transparent);transition:filter .15s ease, transform .11s var(--wt-spring);border:0;border-radius:9px;align-items:center;gap:5px;padding:0 13px;font-size:12px;font-weight:600;display:inline-flex}._9MUeuG_reportCta:hover:not(:disabled){filter:brightness(1.07)}._9MUeuG_reportCta:active:not(:disabled){transform:scale(.965)}._9MUeuG_reportCta:disabled{opacity:.45;cursor:not-allowed}._9MUeuG_legendChip{background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#76768017) 72%, transparent);color:var(--wt-muted);border-radius:999px;align-items:center;gap:5px;padding:2px 8px;font-size:11px;font-weight:500;display:inline-flex}._9MUeuG_unitSummary button{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 86%, transparent);color:var(--dsw-alias-label-primary,#1d1d1f);transition:background .18s var(--wt-spring), border-color .18s var(--wt-spring), transform .12s var(--wt-spring);border-radius:8px;padding:5px 10px;font-size:12px;font-weight:500;line-height:1.4;box-shadow:0 1px 2px #00000008}._9MUeuG_unitSummary button:hover{background:var(--dsw-alias-interactive-bg-hover,#7676801f)}._9MUeuG_page button:focus-visible,._9MUeuG_form button:focus-visible,._9MUeuG_form input:focus-visible,._9MUeuG_page input:focus-visible,._9MUeuG_form select:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#007aff);outline-offset:2px}._9MUeuG_legend{color:var(--wt-muted);align-items:center;gap:5px;margin:0;font-size:11px;font-weight:500;display:flex}._9MUeuG_legend small{margin-left:auto;font-size:11px}._9MUeuG_storyDot,._9MUeuG_taskDot{background:var(--wt-accent);border-radius:2.5px;width:8px;height:8px;display:inline-block}._9MUeuG_taskDot{background:var(--wt-task);border-radius:50%}._9MUeuG_trackingDot{background:var(--wt-tracking);border-radius:50%;width:8px;height:8px;display:inline-block}._9MUeuG_barTracking{border:.5px solid color-mix(in srgb, var(--wt-tracking) 28%, transparent);border-left:3px solid var(--wt-tracking);background:color-mix(in srgb, var(--wt-tracking) 13%, var(--wt-bg))}._9MUeuG_previewTrackingDay{background:color-mix(in srgb, var(--wt-tracking) 16%, transparent);box-shadow:inset 0 2px var(--wt-tracking), inset 0 -2px var(--wt-tracking)}._9MUeuG_previewTrackingDay._9MUeuG_previewStartDay{border-left-color:var(--wt-tracking)}._9MUeuG_previewTrackingDay._9MUeuG_previewEndDay{border-right-color:var(--wt-tracking)}._9MUeuG_help{color:var(--dsw-alias-label-secondary,#6e6e73);margin:8px 0 12px;font-size:11.5px;line-height:1.65}._9MUeuG_calendarArea{flex-direction:column;flex:1;width:100%;min-width:0;max-width:1480px;min-height:0;margin:0 auto;display:flex}._9MUeuG_dragging ._9MUeuG_bar{pointer-events:none}._9MUeuG_calendar{border:.5px solid var(--wt-line);background:var(--wt-bg);border-radius:16px;flex:1;grid-template-rows:auto repeat(5,minmax(0,1fr));grid-template-columns:repeat(7,minmax(0,1fr));min-height:0;display:grid;overflow:hidden;box-shadow:0 4px 20px #0000000d,0 1px 3px #00000008}._9MUeuG_weekHeader{scrollbar-gutter:stable;scrollbar-width:thin;background:color-mix(in srgb, var(--dsw-alias-interactive-bg-hover,#76768014) 72%, var(--wt-bg));border-bottom:.5px solid var(--wt-line);grid-column:1/-1;grid-template-columns:repeat(7,minmax(0,1fr));display:grid;overflow:hidden auto}._9MUeuG_weekday{text-align:center;letter-spacing:.01em;color:var(--wt-muted);background:0 0;padding:7px 8px;font-size:11px;font-weight:600}._9MUeuG_week{border-bottom:.5px solid var(--wt-line);grid-column:1/-1;grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1fr);min-height:0;display:grid;overflow:hidden}._9MUeuG_weekScroll{scrollbar-gutter:stable;scrollbar-width:thin;overscroll-behavior-y:contain;grid-area:1/1;min-height:0;overflow:hidden auto}._9MUeuG_weekScroll:focus-visible{outline:2px solid var(--wt-accent);outline-offset:-2px}._9MUeuG_weekHighlights{scrollbar-gutter:stable;scrollbar-width:thin;pointer-events:none;z-index:3;grid-area:1/1;grid-template-rows:minmax(0,1fr);grid-template-columns:repeat(7,minmax(0,1fr));min-height:0;display:grid;overflow:hidden auto}._9MUeuG_highlightCell{box-sizing:border-box;min-width:0;min-height:0}._9MUeuG_weekContent{min-height:100%;display:flex;position:relative}._9MUeuG_week:last-of-type{border-bottom:0}._9MUeuG_day{border-right:.5px solid var(--wt-line);user-select:none;cursor:pointer;touch-action:none;flex:1 1 0;min-width:0;min-height:0;padding:5px 5px 6px;transition:background .14s;position:relative}._9MUeuG_day:last-child{border-right:0}._9MUeuG_weekend{background:color-mix(in srgb, var(--wt-text) 3.5%, transparent)}._9MUeuG_selectedDay{background:color-mix(in srgb, var(--wt-accent) 13%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--wt-accent) 70%, transparent)}._9MUeuG_dayNumber{z-index:2;min-width:24px;height:23px;color:var(--wt-text);background:color-mix(in srgb, var(--wt-bg) 88%, transparent);font-variant-numeric:tabular-nums;border:0;border-radius:999px;justify-content:flex-start;align-items:center;gap:3px;margin:0 0 0 2px;padding:0 6px;display:inline-flex;position:sticky;top:0}._9MUeuG_dayNumber[aria-current=date]{color:#fff;background:#ff3b30;font-weight:700;box-shadow:0 2px 7px #ff3b305c}._9MUeuG_dayNumber[aria-current=date] small{color:#ffffffd9}._9MUeuG_week ._9MUeuG_dayNumber{letter-spacing:-.015em;font-size:13px;font-weight:600;line-height:1}._9MUeuG_dayNumber small{color:var(--wt-muted);font-size:10px;font-weight:500}._9MUeuG_events{z-index:1;pointer-events:none;grid-template-columns:repeat(7,minmax(0,1fr));grid-auto-rows:23px;align-content:start;gap:3px;padding-top:32px;display:grid;position:absolute;top:0;left:0;right:0}._9MUeuG_events ._9MUeuG_bar:hover{filter:brightness(.96);transform:translateY(-.5px)}._9MUeuG_events ._9MUeuG_bar{pointer-events:auto;white-space:nowrap;text-overflow:ellipsis;text-align:left;cursor:pointer;min-width:0;color:var(--wt-text);transition:filter .14s ease, transform .14s var(--wt-spring);border-radius:6.5px;align-items:center;gap:4px;margin:0 3px;padding:0 9px;font-size:11px;font-weight:520;line-height:20px;display:flex;position:relative;overflow:hidden}._9MUeuG_events ._9MUeuG_bar[draggable=true]{cursor:grab}._9MUeuG_events ._9MUeuG_bar[draggable=true]:active{cursor:grabbing}._9MUeuG_barUnit{border:.5px solid color-mix(in srgb, var(--wt-accent) 28%, transparent);border-left:3px solid var(--wt-accent);background:color-mix(in srgb, var(--wt-accent) 12%, var(--wt-bg))}._9MUeuG_barTask{border:.5px solid color-mix(in srgb, var(--wt-task) 24%, transparent);border-left:3px solid var(--wt-task);background:color-mix(in srgb, var(--wt-task) 11%, var(--wt-bg))}._9MUeuG_barUnverified{border:1px dashed color-mix(in srgb, var(--wt-task) 45%, transparent);border-left:3px solid var(--wt-task);background:color-mix(in srgb, var(--wt-task) 6%, var(--wt-bg))}._9MUeuG_barLabel{white-space:nowrap;text-overflow:ellipsis;flex:1;min-width:0;display:block;overflow:hidden}._9MUeuG_taskBugBadge{box-sizing:border-box;color:#fff;font-variant-numeric:tabular-nums;background:#ff3b30;border-radius:999px;flex:none;justify-content:center;align-items:center;min-width:15px;height:15px;padding:0 4.5px;font-size:9.5px;font-weight:700;line-height:15px;display:inline-flex;box-shadow:0 1px 2px #ff3b304d}._9MUeuG_readOnlyTag{border:.5px solid var(--wt-line);color:var(--wt-muted);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#76768014) 60%, transparent);white-space:nowrap;border-radius:999px;flex:none;align-self:center;padding:2px 9px;font-size:11px;font-weight:500}._9MUeuG_error{color:var(--dsw-alias-state-error-primary,#ff3b30);overflow-wrap:anywhere;font-size:12px;line-height:1.65}._9MUeuG_notice{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-overlay,#76768014) 50%, transparent);color:var(--dsw-alias-label-secondary,#6e6e73);border-radius:10px;padding:9px 12px;font-size:11.5px;line-height:1.65}._9MUeuG_dialog{max-width:94vw;width:min(850px,94vw)!important}._9MUeuG_dialogNarrow{max-width:92vw;width:min(440px,92vw)!important}._9MUeuG_taskDialog{max-width:94vw;font-size:12.5px;line-height:1.5;width:min(960px,94vw)!important}._9MUeuG_taskDialog button{font-size:12px;line-height:18px}._9MUeuG_taskDialog button:not(._9MUeuG_bugTitle){white-space:nowrap}._9MUeuG_bugs{border-top:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);margin-top:16px;padding-top:14px}._9MUeuG_bugToolbar{justify-content:space-between;align-items:center;gap:16px;margin-bottom:10px;display:flex}._9MUeuG_bugColumns{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}._9MUeuG_bugColumns[data-readonly]{grid-template-columns:minmax(0,1fr)}._9MUeuG_bugPanel{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 85%, transparent);border-radius:13px;flex-direction:column;min-width:0;height:clamp(220px,34vh,360px);display:flex;overflow:hidden}._9MUeuG_bugPanelHeading{box-sizing:border-box;background:color-mix(in srgb, var(--dsw-alias-interactive-bg-hover,#76768014) 70%, transparent);border-bottom:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);flex-wrap:wrap;flex:none;justify-content:space-between;align-items:center;gap:4px 8px;min-height:38px;padding:6px 12px;display:flex}._9MUeuG_bugPanelHeading h4{margin:0;font-size:12px;font-weight:600}._9MUeuG_bugPanelHeading small{color:var(--dsw-alias-label-secondary,#6e6e73);margin-left:4px;font-size:11px;font-weight:400}._9MUeuG_bugEmpty{min-height:100px;color:var(--dsw-alias-label-secondary,#6e6e73);flex:1;place-content:center;margin:0;padding:20px;font-size:12px;display:grid}._9MUeuG_bugHeading{justify-content:space-between;align-items:center;gap:8px;display:flex}._9MUeuG_bugHeading h3,._9MUeuG_bugHeading h4{margin:0;font-size:13.5px;font-weight:600}._9MUeuG_bugHeading h4{font-size:12px}._9MUeuG_bugHeading small{color:var(--dsw-alias-label-secondary,#6e6e73);margin-left:4px;font-weight:400}._9MUeuG_bugList{scrollbar-width:thin;scrollbar-gutter:stable;overscroll-behavior-y:contain;flex:1;min-height:0;margin:0;padding:0 12px;list-style:none;overflow-y:auto}._9MUeuG_bugRow{border-bottom:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 85%, transparent);align-items:center;gap:8px;padding:10px 0;display:flex}._9MUeuG_bugRow:last-child{border-bottom:0}._9MUeuG_bugTitle{text-align:left;min-width:0;color:var(--dsw-alias-label-primary,#1d1d1f);cursor:default;background:0 0;border:0;flex:1;gap:3px;padding:0;display:grid}._9MUeuG_bugTitle span{overflow-wrap:anywhere;font-size:12.5px;line-height:1.48}._9MUeuG_bugTitle small,._9MUeuG_bugParent{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:11px}._9MUeuG_bugStatus{background:var(--dsw-alias-interactive-bg-hover,#7676801a);color:var(--dsw-alias-label-secondary,#6e6e73);border-radius:999px;flex:none;padding:2px 8px;font-size:10.5px;font-weight:550}._9MUeuG_bugSearch{flex:0 400px;align-items:center;gap:8px;min-width:0;margin:0;display:flex}._9MUeuG_form ._9MUeuG_bugSearch input{flex:1;width:0;min-width:0;padding:6px 10px}._9MUeuG_bugSearch>button,._9MUeuG_bugHeading>button,._9MUeuG_bugRow>button:not(._9MUeuG_bugTitle){white-space:nowrap;flex:none}._9MUeuG_bugParent{align-items:center;gap:6px;display:inline-flex}@media (width<=760px){._9MUeuG_bugColumns{grid-template-columns:minmax(0,1fr)}._9MUeuG_bugPanel{height:220px}._9MUeuG_bugToolbar{flex-wrap:wrap;gap:8px}._9MUeuG_bugSearch{flex-basis:100%}}._9MUeuG_form{color:var(--dsw-alias-label-primary,#1d1d1f);max-height:68vh;padding:6px;font-size:12.5px;line-height:1.5;overflow-y:auto}._9MUeuG_form input:not([type=checkbox]),._9MUeuG_form select{box-sizing:border-box;width:100%;min-width:0;font:inherit;border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001f) 95%, transparent);background:var(--dsw-alias-bg-base,#f5f5f7);color:var(--dsw-alias-label-primary,#1d1d1f);border-radius:9px;padding:8px 11px;font-size:12.5px;transition:border-color .16s,box-shadow .16s}._9MUeuG_form input:not([type=checkbox]):focus,._9MUeuG_form select:focus{border-color:var(--dsw-alias-state-business-primary,#007aff);box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary,#007aff) 16%, transparent);outline:none}._9MUeuG_form input:read-only{opacity:.72}._9MUeuG_form label{color:var(--dsw-alias-label-secondary,#6e6e73);gap:6px;font-size:11.5px;font-weight:500;display:grid}._9MUeuG_twoColumns{grid-template-columns:1fr 1fr;gap:12px;margin:12px 0;display:grid}._9MUeuG_ranges{gap:8px;margin:8px 0;display:grid}._9MUeuG_rangeRow{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto auto;align-items:center;gap:8px;display:grid}._9MUeuG_rangeRow small{color:var(--dsw-alias-label-secondary,#6e6e73);white-space:nowrap;font-variant-numeric:tabular-nums;font-size:11px}._9MUeuG_rangeRow>button{color:var(--dsw-alias-state-error-primary,#ff3b30);background:0 0;border:0;border-radius:6px;padding:2px 4px;font-size:11.5px;font-weight:550}._9MUeuG_rangeRow>button._9MUeuG_danger{color:#fff;background:var(--dsw-alias-state-error-primary,#ff3b30);border-radius:6px;padding:2px 8px;font-weight:600}._9MUeuG_addRange{border:1px dashed color-mix(in srgb, var(--dsw-alias-border-l2,#00000029) 95%, transparent);color:var(--dsw-alias-state-business-primary,#007aff);background:0 0;border-radius:9px;justify-self:start;margin-bottom:14px;padding:6px 12px;font-size:12px;font-weight:550}._9MUeuG_unitSummary{border-bottom:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);align-items:center;gap:12px;padding-bottom:11px;font-size:12.5px;display:flex}._9MUeuG_unitSummary span{color:var(--dsw-alias-label-secondary,#6e6e73)}._9MUeuG_unitSummary button{margin-left:auto}._9MUeuG_stageHeading{justify-content:space-between;align-items:center;margin-top:18px;display:flex}._9MUeuG_stageHeading h3{margin:0;font-size:14px;font-weight:600;line-height:1.5}._9MUeuG_stageHeading span{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:11.5px}._9MUeuG_stageHeading b{color:var(--dsw-alias-state-business-primary,#007aff);font-variant-numeric:tabular-nums}._9MUeuG_stages{gap:10px;margin-bottom:18px;display:grid}._9MUeuG_stageRow{grid-template-columns:136px minmax(0,1fr);gap:12px;display:grid}._9MUeuG_stageInput{gap:6px;min-width:0;display:grid}._9MUeuG_stageInput>label{display:block}._9MUeuG_halfDayStepper{grid-template-columns:30px minmax(0,1fr) 30px;align-items:stretch;display:grid}._9MUeuG_halfDayStepper input{text-align:center;font-variant-numeric:tabular-nums;-moz-appearance:textfield;appearance:textfield;border-radius:0!important}._9MUeuG_halfDayStepper input::-webkit-inner-spin-button,._9MUeuG_halfDayStepper input::-webkit-outer-spin-button{-webkit-appearance:none;appearance:none;margin:0}._9MUeuG_halfDayStepper button{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001f) 95%, transparent);color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-bg-layer-1,#fff);padding:0;font-size:14px;line-height:1}._9MUeuG_halfDayStepper button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,#7676801f)}._9MUeuG_halfDayStepper button:first-child{border-right:0;border-radius:9px 0 0 9px}._9MUeuG_halfDayStepper button:last-child{border-left:0;border-radius:0 9px 9px 0}._9MUeuG_halfDayStepper button:disabled{opacity:.4;cursor:default}._9MUeuG_result{border-bottom:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 88%, transparent);gap:6px;padding:10px 0;display:grid}._9MUeuG_reportDialog{width:min(1180px,100vw - 48px)!important;max-width:calc(100vw - 48px)!important}._9MUeuG_reportForm{max-height:68vh}._9MUeuG_reportToolbar{border-bottom:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);justify-content:space-between;align-items:center;gap:16px;padding:0 0 12px;display:flex;overflow-x:auto}._9MUeuG_reportWeekNav{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001f) 95%, transparent);background:var(--dsw-alias-bg-layer-1,#fff);border-radius:9px;flex:none;align-items:center;height:32px;display:flex;box-shadow:0 1px 2px #00000008}._9MUeuG_reportToolbar svg{fill:none;stroke:currentColor;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round;flex:none;width:14px;height:14px}._9MUeuG_reportToolbar ._9MUeuG_reportNavButton,._9MUeuG_reportToolbar ._9MUeuG_reportToolbarButton{min-width:0;height:28px;color:var(--dsw-alias-label-secondary,#6e6e73);font:inherit;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:7px;flex:none;justify-content:center;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;line-height:1;display:inline-flex}._9MUeuG_reportToolbar ._9MUeuG_reportNavButton{width:28px;margin:0 2px;padding:0}._9MUeuG_reportToolbar button:hover:not(:disabled),._9MUeuG_reportWeekPicker:hover{color:var(--dsw-alias-label-primary,#1d1d1f);background:var(--dsw-alias-interactive-bg-hover,#7676801f)}._9MUeuG_reportToolbar button:disabled{cursor:default;opacity:.42}._9MUeuG_reportToolbar button[aria-pressed=true]{color:var(--dsw-alias-state-business-primary,#007aff);background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#007aff) 12%, transparent)}._9MUeuG_reportWeekNav ._9MUeuG_reportWeekPicker{border-right:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);border-left:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);height:28px;color:var(--dsw-alias-label-primary,#1d1d1f);font-variant-numeric:tabular-nums;white-space:nowrap;cursor:pointer;align-items:center;gap:8px;padding:0 11px;font-size:12px;display:flex;position:relative}._9MUeuG_reportWeekPicker>svg{color:var(--dsw-alias-label-secondary,#6e6e73)}._9MUeuG_reportWeekPicker b{color:var(--dsw-alias-label-tertiary,#8e8e93);margin:0 3px;font-weight:400}._9MUeuG_reportWeekPicker input[type=date]{opacity:0;cursor:pointer;width:100%;height:100%;padding:0;position:absolute;inset:0}._9MUeuG_reportWeekPicker:focus-within{outline:2px solid var(--dsw-alias-state-business-primary,#007aff);outline-offset:2px;border-radius:4px}._9MUeuG_reportWeekActions{flex:none;gap:5px;display:flex}._9MUeuG_reportTotal{color:var(--dsw-alias-label-secondary,#6e6e73);font-variant-numeric:tabular-nums;align-self:center;margin-right:auto;font-size:12px}._9MUeuG_reportTableScroll{overflow-x:auto}._9MUeuG_reportTable{border-collapse:collapse;table-layout:fixed;text-align:left;width:100%;min-width:960px;font-size:12px}._9MUeuG_reportTable th{color:var(--dsw-alias-label-secondary,#6e6e73);white-space:nowrap;font-size:11px;font-weight:600}._9MUeuG_reportTable th,._9MUeuG_reportTable td{border-bottom:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#00000014) 88%, transparent);vertical-align:top;padding:10px 8px}._9MUeuG_reportTable th:first-child{width:32px}._9MUeuG_reportTable th:nth-child(2){width:30%}._9MUeuG_reportTable th:nth-child(3){width:78px}._9MUeuG_reportTable th:nth-child(4){width:75px}._9MUeuG_reportTable th:nth-child(5){width:86px}._9MUeuG_reportTable th:nth-child(6),._9MUeuG_reportTable th:nth-child(7){width:134px}._9MUeuG_reportTable strong{overflow-wrap:anywhere;font-weight:550;line-height:1.55;display:block}._9MUeuG_reportTable small{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:10.5px}._9MUeuG_reportTable p{margin:4px 0 0}._9MUeuG_reportTable input[type=checkbox]{margin-top:6px}._9MUeuG_reportTable ._9MUeuG_itemLink{margin:3px 0;font-size:11px}._9MUeuG_requirementPicker{gap:10px;display:grid}._9MUeuG_requirementPicker>._9MUeuG_help{margin:0}._9MUeuG_requirementResults{gap:6px;max-height:330px;display:grid;overflow-y:auto}._9MUeuG_requirementResult{align-items:center;gap:6px;display:flex}._9MUeuG_requirementChoice{border:.5px solid color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 90%, transparent);min-width:0;color:var(--dsw-alias-label-primary,#1d1d1f);background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 92%, transparent);text-align:left;border-radius:11px;flex:1;gap:5px;padding:10px 12px;transition:background .14s,border-color .14s;display:grid}._9MUeuG_requirementChoice:hover{background:var(--dsw-alias-interactive-bg-hover,#76768014)}._9MUeuG_requirementChoice[aria-pressed=true]{border-color:var(--dsw-alias-state-business-primary,#007aff);background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#007aff) 10%, var(--dsw-alias-bg-layer-1,#fff))}._9MUeuG_requirementChoice strong{overflow-wrap:anywhere;font-size:12.5px;font-weight:550;line-height:1.5}._9MUeuG_requirementChoice span{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:11px;line-height:1.5}._9MUeuG_result strong{font-size:12.5px;font-weight:550;line-height:1.55}._9MUeuG_result small{color:var(--dsw-alias-label-secondary,#6e6e73);font-size:11px}._9MUeuG_result button{color:var(--dsw-alias-state-business-primary,#007aff);background:0 0;border:0;justify-self:start;padding:0;font-size:11.5px;font-weight:550}@media (width<=1000px){._9MUeuG_page{padding:10px 12px}._9MUeuG_toolbar h2{font-size:16px}}@media (width<=720px){._9MUeuG_toolbar{flex-wrap:wrap;align-items:center}._9MUeuG_period{gap:6px 12px}._9MUeuG_navigation{gap:4px}._9MUeuG_legend small{display:none}._9MUeuG_twoColumns{grid-template-columns:1fr}._9MUeuG_stageRow{grid-template-columns:100px minmax(0,1fr)}._9MUeuG_rangeRow{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)}}@media (prefers-reduced-motion:reduce){._9MUeuG_day,._9MUeuG_events ._9MUeuG_bar,._9MUeuG_navigation button{transition:none}}._9MUeuG_userPicker{--assignee-picker-min-width:150px;--assignee-dropdown-width:280px;align-items:center}._9MUeuG_resizeHandle{cursor:ew-resize;opacity:0;width:14px;position:absolute;top:0;bottom:0}._9MUeuG_resizeHandle:after{content:\"\";background:currentColor;border-radius:2px;width:2px;position:absolute;top:4px;bottom:4px;left:6px}._9MUeuG_bar:hover ._9MUeuG_resizeHandle{opacity:.65}._9MUeuG_resizeStart{left:0}._9MUeuG_resizeEnd{right:0}._9MUeuG_previewStatus{height:22px;color:var(--wt-muted);white-space:nowrap;text-overflow:ellipsis;flex:none;font-size:11px;font-weight:500;line-height:22px;overflow:hidden}._9MUeuG_previewUnitDay{background:color-mix(in srgb, var(--wt-accent) 16%, transparent);box-shadow:inset 0 2px var(--wt-accent), inset 0 -2px var(--wt-accent)}._9MUeuG_previewTaskDay{background:color-mix(in srgb, var(--wt-task) 16%, transparent);box-shadow:inset 0 2px var(--wt-task), inset 0 -2px var(--wt-task)}._9MUeuG_highlightCell._9MUeuG_previewStartDay{border-left:2px solid var(--wt-accent)}._9MUeuG_highlightCell._9MUeuG_previewEndDay{border-right:2px solid var(--wt-accent)}._9MUeuG_previewTaskDay._9MUeuG_previewStartDay{border-left-color:var(--wt-task)}._9MUeuG_previewTaskDay._9MUeuG_previewEndDay{border-right-color:var(--wt-task)}._9MUeuG_previewing ._9MUeuG_bar{opacity:.48}._9MUeuG_day[data-highlighted] ._9MUeuG_dayNumber{font-weight:700}._9MUeuG_previewDisabledDay{cursor:not-allowed;opacity:.62;background:color-mix(in srgb, var(--dsw-alias-state-error-primary,#ff3b30) 12%, transparent);box-shadow:inset 0 0 0 1px var(--dsw-alias-state-error-primary,#ff3b30)}._9MUeuG_previewDisabledStatus{color:var(--dsw-alias-state-error-primary,#ff3b30)}._9MUeuG_itemLink{color:var(--dsw-alias-label-secondary,#6e6e73);justify-self:start;align-items:center;gap:6px;font-size:11px;display:inline-flex}";
		const tagId = "@stephen1620/dsh-tomato-board/worktime.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@stephen1620/dsh-tomato-board";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var worktime_module_css_default = {
			"addRange": "_9MUeuG_addRange",
			"bar": "_9MUeuG_bar",
			"barLabel": "_9MUeuG_barLabel",
			"barTask": "_9MUeuG_barTask",
			"barTracking": "_9MUeuG_barTracking",
			"barUnit": "_9MUeuG_barUnit",
			"barUnverified": "_9MUeuG_barUnverified",
			"bugColumns": "_9MUeuG_bugColumns",
			"bugEmpty": "_9MUeuG_bugEmpty",
			"bugHeading": "_9MUeuG_bugHeading",
			"bugList": "_9MUeuG_bugList",
			"bugPanel": "_9MUeuG_bugPanel",
			"bugPanelHeading": "_9MUeuG_bugPanelHeading",
			"bugParent": "_9MUeuG_bugParent",
			"bugRow": "_9MUeuG_bugRow",
			"bugSearch": "_9MUeuG_bugSearch",
			"bugStatus": "_9MUeuG_bugStatus",
			"bugTitle": "_9MUeuG_bugTitle",
			"bugToolbar": "_9MUeuG_bugToolbar",
			"bugs": "_9MUeuG_bugs",
			"calendar": "_9MUeuG_calendar",
			"calendarArea": "_9MUeuG_calendarArea",
			"danger": "_9MUeuG_danger",
			"day": "_9MUeuG_day",
			"dayNumber": "_9MUeuG_dayNumber",
			"dialog": "_9MUeuG_dialog",
			"dialogNarrow": "_9MUeuG_dialogNarrow",
			"dragging": "_9MUeuG_dragging",
			"error": "_9MUeuG_error",
			"events": "_9MUeuG_events",
			"form": "_9MUeuG_form",
			"halfDayStepper": "_9MUeuG_halfDayStepper",
			"help": "_9MUeuG_help",
			"highlightCell": "_9MUeuG_highlightCell",
			"itemLink": "_9MUeuG_itemLink",
			"legend": "_9MUeuG_legend",
			"legendChip": "_9MUeuG_legendChip",
			"navIconBtn": "_9MUeuG_navIconBtn",
			"navSegment": "_9MUeuG_navSegment",
			"navSegmentBtn": "_9MUeuG_navSegmentBtn",
			"navigation": "_9MUeuG_navigation",
			"notice": "_9MUeuG_notice",
			"page": "_9MUeuG_page",
			"period": "_9MUeuG_period",
			"previewDisabledDay": "_9MUeuG_previewDisabledDay",
			"previewDisabledStatus": "_9MUeuG_previewDisabledStatus",
			"previewEndDay": "_9MUeuG_previewEndDay",
			"previewStartDay": "_9MUeuG_previewStartDay",
			"previewStatus": "_9MUeuG_previewStatus",
			"previewTaskDay": "_9MUeuG_previewTaskDay",
			"previewTrackingDay": "_9MUeuG_previewTrackingDay",
			"previewUnitDay": "_9MUeuG_previewUnitDay",
			"previewing": "_9MUeuG_previewing",
			"rangeRow": "_9MUeuG_rangeRow",
			"ranges": "_9MUeuG_ranges",
			"readOnlyTag": "_9MUeuG_readOnlyTag",
			"reportCta": "_9MUeuG_reportCta",
			"reportDialog": "_9MUeuG_reportDialog",
			"reportForm": "_9MUeuG_reportForm",
			"reportNavButton": "_9MUeuG_reportNavButton",
			"reportTable": "_9MUeuG_reportTable",
			"reportTableScroll": "_9MUeuG_reportTableScroll",
			"reportToolbar": "_9MUeuG_reportToolbar",
			"reportToolbarButton": "_9MUeuG_reportToolbarButton",
			"reportTotal": "_9MUeuG_reportTotal",
			"reportWeekActions": "_9MUeuG_reportWeekActions",
			"reportWeekNav": "_9MUeuG_reportWeekNav",
			"reportWeekPicker": "_9MUeuG_reportWeekPicker",
			"requirementChoice": "_9MUeuG_requirementChoice",
			"requirementPicker": "_9MUeuG_requirementPicker",
			"requirementResult": "_9MUeuG_requirementResult",
			"requirementResults": "_9MUeuG_requirementResults",
			"resizeEnd": "_9MUeuG_resizeEnd",
			"resizeHandle": "_9MUeuG_resizeHandle",
			"resizeStart": "_9MUeuG_resizeStart",
			"result": "_9MUeuG_result",
			"selectedDay": "_9MUeuG_selectedDay",
			"stageHeading": "_9MUeuG_stageHeading",
			"stageInput": "_9MUeuG_stageInput",
			"stageRow": "_9MUeuG_stageRow",
			"stages": "_9MUeuG_stages",
			"storyDot": "_9MUeuG_storyDot",
			"taskBugBadge": "_9MUeuG_taskBugBadge",
			"taskDialog": "_9MUeuG_taskDialog",
			"taskDot": "_9MUeuG_taskDot",
			"toolbar": "_9MUeuG_toolbar",
			"trackingDot": "_9MUeuG_trackingDot",
			"twoColumns": "_9MUeuG_twoColumns",
			"unitSummary": "_9MUeuG_unitSummary",
			"userPicker": "_9MUeuG_userPicker",
			"week": "_9MUeuG_week",
			"weekContent": "_9MUeuG_weekContent",
			"weekHeader": "_9MUeuG_weekHeader",
			"weekHighlights": "_9MUeuG_weekHighlights",
			"weekScroll": "_9MUeuG_weekScroll",
			"weekday": "_9MUeuG_weekday",
			"weekend": "_9MUeuG_weekend"
		};
		//#endregion
		//#region src/client/TaskBugs.tsx
		function TaskBugs({ itemKey, readOnly, disabled, request, onBusyChange, onNotify, onCountChange }) {
			const [data, setData] = (0, react.useState)(null);
			const [loading, setLoading] = (0, react.useState)(true);
			const [error, setError] = (0, react.useState)("");
			const [version, setVersion] = (0, react.useState)(0);
			const [query, setQuery] = (0, react.useState)("");
			const [submitted, setSubmitted] = (0, react.useState)("");
			const [searchVersion, setSearchVersion] = (0, react.useState)(0);
			const [results, setResults] = (0, react.useState)([]);
			const [searching, setSearching] = (0, react.useState)(false);
			const [linking, setLinking] = (0, react.useState)("");
			const pending = (0, react.useRef)(false);
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				setLoading(true);
				setError("");
				request(`/task-bugs?itemKey=${encodeURIComponent(itemKey)}`, void 0, controller.signal).then((value) => {
					if (!controller.signal.aborted) {
						setData(value);
						onCountChange(itemKey, value.linked.length);
					}
				}).catch((error) => {
					if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Bug 读取失败");
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, [
				itemKey,
				request,
				version,
				onCountChange
			]);
			(0, react.useEffect)(() => {
				if (!submitted) {
					setResults([]);
					setSearching(false);
					return;
				}
				const controller = new AbortController();
				setSearching(true);
				setError("");
				setResults([]);
				request(`/task-bugs?itemKey=${encodeURIComponent(itemKey)}&q=${encodeURIComponent(submitted)}`, void 0, controller.signal).then((value) => {
					if (!controller.signal.aborted) setResults(value.items);
				}).catch((error) => {
					if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Bug 搜索失败");
				}).finally(() => {
					if (!controller.signal.aborted) setSearching(false);
				});
				return () => controller.abort();
			}, [
				itemKey,
				request,
				submitted,
				searchVersion
			]);
			async function link(bug) {
				if (!data?.canLink || disabled || readOnly || pending.current || loading) return;
				pending.current = true;
				onBusyChange(true);
				setLinking(bug.itemKey);
				setError("");
				const previous = data;
				setData({
					...data,
					linked: [...data.linked, bug]
				});
				onCountChange(itemKey, data.linked.length + 1);
				try {
					const result = await request("/task-bug", {
						itemKey,
						bugKey: bug.itemKey
					});
					setData((current) => current ? {
						...current,
						linked: current.linked.map((value) => value.itemKey === bug.itemKey ? result.bug : value)
					} : current);
					onCountChange(itemKey, result.count);
					onNotify("Bug 已关联到番茄 Task");
				} catch (error) {
					setData(previous);
					onCountChange(itemKey, previous.linked.length);
					const message = `${error instanceof Error ? error.message : "Bug 关联失败"}；请刷新核对番茄中的关联结果`;
					setError(message);
					onNotify(message, true);
				} finally {
					pending.current = false;
					setLinking("");
					onBusyChange(false);
				}
			}
			const linkedKeys = new Set(data?.linked.map((bug) => bug.itemKey));
			const candidates = (submitted ? results : data?.suggested ?? []).filter((bug) => !linkedKeys.has(bug.itemKey));
			function row(bug, candidate = false) {
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
					className: worktime_module_css_default.bugRow,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.bugTitle,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: bug.title }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: bug.itemKey })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: worktime_module_css_default.bugStatus,
							children: linking === bug.itemKey ? "关联中…" : bug.status || "未知状态"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, { itemKey: bug.itemKey }),
						candidate && !readOnly && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							size: "sm",
							variant: "outline",
							disabled: disabled || loading || Boolean(linking) || !data?.canLink,
							onClick: () => void link(bug),
							children: "关联"
						})
					]
				}, bug.itemKey);
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: worktime_module_css_default.bugs,
				"aria-label": "关联 Bug",
				"aria-busy": loading,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: worktime_module_css_default.bugToolbar,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.bugHeading,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "关联 Bug" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								size: "sm",
								variant: "ghost",
								disabled: disabled || loading || Boolean(linking),
								onClick: () => {
									setVersion((value) => value + 1);
									setSearchVersion((value) => value + 1);
								},
								children: "刷新"
							})]
						}), !readOnly && data && !loading && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
							className: worktime_module_css_default.bugSearch,
							onSubmit: (event) => {
								event.preventDefault();
								setSubmitted(query.trim());
								setSearchVersion((value) => value + 1);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								"aria-label": "搜索 Bug",
								maxLength: 120,
								placeholder: "搜索其他 Bug 标题或编号",
								value: query,
								disabled: disabled || Boolean(linking),
								onChange: (event) => {
									setQuery(event.target.value);
									if (!event.target.value.trim()) setSubmitted("");
								}
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								size: "sm",
								type: "submit",
								variant: "outline",
								disabled: disabled || searching || !query.trim() || Boolean(linking),
								children: "搜索"
							})]
						})]
					}),
					loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: worktime_module_css_default.bugEmpty,
						children: "正在读取…"
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: worktime_module_css_default.bugColumns,
						"data-readonly": readOnly || void 0,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: worktime_module_css_default.bugPanel,
							"aria-label": "已关联 Bug",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: worktime_module_css_default.bugPanelHeading,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h4", { children: ["已关联 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: data?.linked.length ?? 0 })] })
							}), data?.linked.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								className: worktime_module_css_default.bugList,
								children: data.linked.map((bug) => row(bug))
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: worktime_module_css_default.bugEmpty,
								children: "暂无关联 Bug"
							})]
						}), !readOnly && data && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: worktime_module_css_default.bugPanel,
							"aria-label": "可关联缺陷",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: worktime_module_css_default.bugPanelHeading,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h4", { children: [
										submitted ? "搜索结果" : "父需求下的缺陷",
										" ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: searching ? "…" : candidates.length })
									] }),
									!submitted && data.parent && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: worktime_module_css_default.bugParent,
										title: data.parent.title,
										children: [data.parent.itemKey, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, { itemKey: data.parent.itemKey })]
									}),
									submitted && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => {
											setSubmitted("");
											setQuery("");
										},
										children: "返回"
									})
								]
							}), searching ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: worktime_module_css_default.bugEmpty,
								children: "正在搜索…"
							}) : candidates.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								className: worktime_module_css_default.bugList,
								children: candidates.map((bug) => row(bug, true))
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: worktime_module_css_default.bugEmpty,
								children: submitted ? "未找到可关联的 Bug" : "暂无可关联的缺陷"
							})]
						})]
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: worktime_module_css_default.error,
						children: error
					})
				]
			});
		}
		//#endregion
		//#region src/task-report-model.ts
		/** Reporting weeks follow Monday–Sunday, independently of the calendar viewport. */
		function reportWeek(day) {
			return addDays(day, -(((/* @__PURE__ */ new Date(`${day}T00:00:00Z`)).getUTCDay() + 6) % 7));
		}
		/** At most two selected Tasks share one person-day, in half-day units. */
		function suggestReportDays(tasks, start) {
			const days = Object.fromEntries(tasks.map((task) => [task.itemKey, 0]));
			const conflicts = [];
			for (const date of datesBetween(start, addDays(start, 6))) {
				const active = tasks.filter((task) => task.start <= date && date <= task.end);
				if (active.length > 2) {
					conflicts.push({
						date,
						itemKeys: active.map((task) => task.itemKey)
					});
					continue;
				}
				for (const task of active) days[task.itemKey] += active.length === 2 ? .5 : 1;
			}
			return {
				days,
				conflicts
			};
		}
		/** Completed/closed work keeps its recorded actual dates; drafts follow current plans. */
		function isReportTerminal(status) {
			return [
				"工时核对",
				"工时核对中",
				"已完成",
				"已取消",
				"延期解决"
			].includes(status);
		}
		function reportDates(task, draft = {}) {
			const recorded = isReportTerminal(task.status);
			return {
				start: draft.start ?? (recorded ? task.actualStart || task.start : task.start),
				end: draft.end ?? (recorded ? task.actualEnd || task.end : task.end)
			};
		}
		//#endregion
		//#region src/client/TaskReport.tsx
		const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai" }).format(/* @__PURE__ */ new Date());
		const errorText$1 = (error) => error instanceof Error ? error.message : "报工失败";
		const outcomeText = {
			success: "报工成功",
			skipped: "已报工，跳过",
			failed: "未完成",
			partial: "部分完成",
			unknown: "结果待核对"
		};
		function TaskReport({ request, onClose, onSaved, onNotify }) {
			const [week, setWeek] = (0, react.useState)(() => reportWeek(today()));
			const end = addDays(week, 6);
			const [version, setVersion] = (0, react.useState)(0);
			const [tasks, setTasks] = (0, react.useState)([]);
			const [selected, setSelected] = (0, react.useState)(/* @__PURE__ */ new Set());
			const [drafts, setDrafts] = (0, react.useState)({});
			const [results, setResults] = (0, react.useState)({});
			const [loading, setLoading] = (0, react.useState)(true);
			const [busy, setBusy] = (0, react.useState)(false);
			const submitting = (0, react.useRef)(false);
			const [error, setError] = (0, react.useState)("");
			const [uncertain, setUncertain] = (0, react.useState)(false);
			const [constraints, setConstraints] = (0, react.useState)({});
			const selectedTasks = (0, react.useMemo)(() => tasks.filter((task) => selected.has(task.itemKey)), [tasks, selected]);
			const suggestions = (0, react.useMemo)(() => {
				const allocation = suggestReportDays(tasks.filter((task) => selected.has(task.itemKey) || [
					"工时核对",
					"工时核对中",
					"已完成"
				].includes(task.status)), week);
				return {
					...allocation,
					conflicts: allocation.conflicts.filter((value) => value.itemKeys.some((key) => selected.has(key)))
				};
			}, [
				tasks,
				selected,
				week
			]);
			const daysFor = (task) => Number(drafts[task.itemKey]?.days ?? suggestions.days[task.itemKey] ?? 0);
			const startFor = (task) => reportDates(task, drafts[task.itemKey]).start;
			const endFor = (task) => reportDates(task, drafts[task.itemKey]).end;
			const total = selectedTasks.reduce((sum, task) => sum + daysFor(task), 0);
			const invalid = selectedTasks.some((task) => !Number.isFinite(daysFor(task)) || daysFor(task) <= 0 || !Number.isInteger(daysFor(task) * 2) || !startFor(task) || !endFor(task) || endFor(task) < startFor(task) || constraints.finishRange && (endFor(task) < constraints.finishRange[0] || endFor(task) > constraints.finishRange[1]) || constraints.daysMin != null && daysFor(task) < constraints.daysMin || constraints.daysMax != null && daysFor(task) > constraints.daysMax);
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				setLoading(true);
				setError("");
				setTasks([]);
				setSelected(/* @__PURE__ */ new Set());
				setDrafts({});
				setResults({});
				setUncertain(false);
				Promise.all([request(`/history?start=${week}&end=${end}&assignee=currentUser()`, void 0, controller.signal), request("/report-options", void 0, controller.signal)]).then(([data, limits]) => {
					if (controller.signal.aborted) return;
					if (data.truncated) throw new Error("本周 Task 过多，未获取完整数据，请在番茄中报工");
					setTasks(data.tasks);
					setConstraints(limits);
					setSelected(new Set(data.tasks.filter((task) => !isReportTerminal(task.status) && task.start >= week && task.end <= end).map((task) => task.itemKey)));
				}).catch((error) => {
					if (!controller.signal.aborted) setError(errorText$1(error));
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, [
				week,
				end,
				version,
				request
			]);
			function toggle(key) {
				setSelected((current) => {
					const next = new Set(current);
					if (next.has(key)) next.delete(key);
					else next.add(key);
					return next;
				});
			}
			function edit(key, field, value) {
				setDrafts((current) => ({
					...current,
					[key]: {
						...current[key],
						[field]: value
					}
				}));
			}
			async function submit() {
				if (submitting.current || !selectedTasks.length || invalid || suggestions.conflicts.length || uncertain) return;
				submitting.current = true;
				setBusy(true);
				setError("");
				const payload = selectedTasks.map((task) => ({
					itemKey: task.itemKey,
					expectedStatus: task.status,
					expectedStart: task.start,
					expectedEnd: task.end,
					expectedActualDays: task.actualDays,
					expectedActualStart: task.actualStart,
					expectedActualEnd: task.actualEnd,
					days: daysFor(task),
					actualStart: startFor(task),
					actualEnd: endFor(task)
				}));
				try {
					const data = await request("/report", {
						start: week,
						end,
						tasks: payload
					});
					setResults(Object.fromEntries(data.results.map((result) => [result.itemKey, result])));
					setSelected(/* @__PURE__ */ new Set());
					setTasks((current) => current.map((task) => {
						const result = data.results.find((value) => value.itemKey === task.itemKey);
						const input = payload.find((value) => value.itemKey === task.itemKey);
						return result ? {
							...task,
							status: result.currentStatus || task.status,
							...result.fieldsWritten && input ? {
								actualDays: input.days,
								actualStart: input.actualStart,
								actualEnd: input.actualEnd
							} : {}
						} : task;
					}));
					setUncertain(data.results.some((result) => result.outcome === "unknown"));
					const success = data.results.filter((result) => result.outcome === "success").length;
					const failed = data.results.filter((result) => !["success", "skipped"].includes(result.outcome)).length;
					onNotify(`报工完成：成功 ${success} 项${failed ? `，${failed} 项需处理` : ""}`, failed > 0);
					if (!failed && data.results.length === payload.length) onClose();
				} catch (error) {
					setError(`未能确认提交结果，请刷新并核对各 Task 后再操作：${errorText$1(error)}`);
					setUncertain(true);
					onNotify("报工结果待核对，请刷新查看", true);
				} finally {
					submitting.current = false;
					setBusy(false);
					onSaved();
				}
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open: true,
				title: "一键报工",
				closeLabel: "关闭",
				className: worktime_module_css_default.reportDialog,
				onClose: () => {
					if (!busy) onClose();
				},
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: worktime_module_css_default.reportTotal,
						children: [
							"已选 ",
							selectedTasks.length,
							" 项 · ",
							Number.isFinite(total) ? total : 0,
							" 人天"
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "ghost",
						disabled: busy,
						onClick: onClose,
						children: "关闭"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "primary",
						disabled: busy || loading || !selectedTasks.length || invalid || !!suggestions.conflicts.length || uncertain,
						onClick: () => void submit(),
						children: busy ? "正在报工…" : "确认工时并流转"
					})
				] }),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: `${worktime_module_css_default.form} ${worktime_module_css_default.reportForm}`,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.reportToolbar,
							role: "toolbar",
							"aria-label": "报工周切换",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: worktime_module_css_default.reportWeekNav,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: worktime_module_css_default.reportNavButton,
										"aria-label": "上一周",
										title: "上一周",
										disabled: busy,
										onClick: () => setWeek(addDays(week, -7)),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 16 16",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m10 4-4 4 4 4" })
										})
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: worktime_module_css_default.reportWeekPicker,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 16 16",
												"aria-hidden": "true",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
													x: "2.5",
													y: "3.5",
													width: "11",
													height: "10",
													rx: "2"
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5 2v3m6-3v3M3 7h10" })]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
												week.replaceAll("-", "."),
												" ",
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: "—" }),
												" ",
												end.replaceAll("-", ".")
											] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												type: "date",
												"aria-label": "报工所在周",
												value: week,
												disabled: busy,
												onClick: (event) => {
													try {
														event.currentTarget.showPicker?.();
													} catch {}
												},
												onChange: (event) => {
													if (event.target.value) setWeek(reportWeek(event.target.value));
												}
											})
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: worktime_module_css_default.reportNavButton,
										"aria-label": "下一周",
										title: "下一周",
										disabled: busy,
										onClick: () => setWeek(addDays(week, 7)),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 16 16",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m6 4 4 4-4 4" })
										})
									})
								]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: worktime_module_css_default.reportWeekActions,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: worktime_module_css_default.reportToolbarButton,
									disabled: busy,
									"aria-pressed": week === reportWeek(today()),
									onClick: () => setWeek(reportWeek(today())),
									children: "本周"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: worktime_module_css_default.reportToolbarButton,
									disabled: busy || loading,
									onClick: () => setVersion((value) => value + 1),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 16 16",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13 6a5.2 5.2 0 1 0 .2 3M13 2.5V6H9.5" })
									}), "刷新"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: worktime_module_css_default.help,
							children: "单位：人天，最小 0.5。同一天一个 Task 默认 1，两个各 0.5；已报工 Task 仍计入当日任务数。实际日期默认取当前计划日期，可修改；确认后写入实际工时并流转。"
						}),
						suggestions.conflicts.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: worktime_module_css_default.notice,
							role: "alert",
							children: [suggestions.conflicts.map((value) => `${value.date} 有 ${value.itemKeys.length} 个 Task`).join("；"), "。最小单位为 0.5，请取消部分选择或先调整排期。"]
						}),
						selectedTasks.some((task) => task.start < week || task.end > end) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: worktime_module_css_default.notice,
							children: "跨周 Task 的建议工时仅统计本周；提交会覆盖整项 Task 的实际工时，请核对总工时及实际日期。"
						}),
						constraints.finishRange && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: worktime_module_css_default.help,
							children: [
								"番茄允许的实际完成日期：",
								constraints.finishRange.join(" — "),
								"。"
							]
						}),
						invalid && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: worktime_module_css_default.error,
							children: "请核对工时和日期：工时须为正数且以 0.5 递增，日期和工时须符合番茄允许范围。"
						}),
						error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							className: worktime_module_css_default.error,
							children: error
						}),
						uncertain && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: worktime_module_css_default.notice,
							children: "部分结果待核对，请先点击刷新查看服务器数据，再决定是否继续。"
						}),
						loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "status",
							children: "正在读取本周 Task…"
						}) : tasks.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "本周没有 Task" }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: worktime_module_css_default.reportTableScroll,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("table", {
								className: worktime_module_css_default.reportTable,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: "选择" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: "Task" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: "状态" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: "计划 / 已报" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: "本次实际工时" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: "实际开始" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: "实际结束" })
								] }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tbody", { children: tasks.map((task) => {
									const result = results[task.itemKey];
									const disabled = busy || isReportTerminal(task.status) || uncertain || !!result;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											"aria-label": `选择 ${task.itemKey}`,
											checked: selected.has(task.itemKey),
											disabled,
											onChange: () => toggle(task.itemKey)
										}) }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("td", { children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", { children: [task.itemType === "跟踪任务" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, {
												tone: typeTone(task.itemType),
												children: "跟踪任务"
											}), task.title] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: worktime_module_css_default.itemLink,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: task.itemKey }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, {
													itemKey: task.itemKey,
													disabled: busy
												})]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
												task.start,
												" — ",
												task.end,
												(task.start < week || task.end > end) && " · 跨周"
											] }),
											result && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
												className: result.outcome === "success" || result.outcome === "skipped" ? worktime_module_css_default.help : worktime_module_css_default.error,
												children: [
													outcomeText[result.outcome],
													result.steps.length ? ` · ${result.steps.join("；")}` : "",
													result.error ? `：${result.error}` : ""
												]
											})
										] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: task.status }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("td", { children: [
											task.days,
											" / ",
											task.actualDays ?? "—"
										] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "number",
											min: "0.5",
											step: "0.5",
											"aria-label": `${task.itemKey} 实际工时`,
											value: drafts[task.itemKey]?.days ?? suggestions.days[task.itemKey] ?? task.actualDays ?? "",
											disabled: disabled || !selected.has(task.itemKey),
											onChange: (event) => edit(task.itemKey, "days", event.target.value)
										}) }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "date",
											"aria-label": `${task.itemKey} 实际开始`,
											value: startFor(task),
											disabled: disabled || !selected.has(task.itemKey),
											onChange: (event) => edit(task.itemKey, "start", event.target.value)
										}) }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "date",
											"aria-label": `${task.itemKey} 实际结束`,
											value: endFor(task),
											disabled: disabled || !selected.has(task.itemKey),
											onChange: (event) => edit(task.itemKey, "end", event.target.value)
										}) })
									] }, task.itemKey);
								}) })]
							})
						})
					]
				})
			});
		}
		//#endregion
		//#region src/client/RequirementPicker.tsx
		function RequirementPicker({ items, selected, disabled, request, onSelect }) {
			const [query, setQuery] = (0, react.useState)("");
			const [results, setResults] = (0, react.useState)([]);
			const [loading, setLoading] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [truncated, setTruncated] = (0, react.useState)(false);
			const q = query.trim();
			(0, react.useEffect)(() => {
				if (!q) {
					setResults([]);
					setError("");
					setLoading(false);
					setTruncated(false);
					return;
				}
				const controller = new AbortController();
				setLoading(true);
				setError("");
				setResults([]);
				setTruncated(false);
				const timer = window.setTimeout(() => {
					request(`/requirements?q=${encodeURIComponent(q)}`, void 0, controller.signal).then((data) => {
						if (!controller.signal.aborted) {
							setResults(data.items);
							setTruncated(data.truncated);
						}
					}).catch((error) => {
						if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "搜索失败");
					}).finally(() => {
						if (!controller.signal.aborted) setLoading(false);
					});
				}, 300);
				return () => {
					window.clearTimeout(timer);
					controller.abort();
				};
			}, [q, request]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: worktime_module_css_default.requirementPicker,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "search",
						autoFocus: true,
						"aria-label": "搜索需求编号或标题",
						placeholder: "搜索需求编号或标题（不限负责人）",
						maxLength: 120,
						value: query,
						disabled,
						onChange: (event) => {
							setQuery(event.target.value);
							onSelect("");
						}
					}),
					!q ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
						"aria-label": "我的需求",
						value: selected,
						disabled,
						onChange: (event) => onSelect(event.target.value),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "",
							children: "从我的需求中选择"
						}), items.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
							value: item.itemKey,
							children: [
								item.itemKey,
								" · ",
								item.title
							]
						}, item.itemKey))]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						className: worktime_module_css_default.help,
						children: "正在搜索…"
					}) : error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: worktime_module_css_default.error,
						children: error
					}) : results.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: worktime_module_css_default.help,
						children: "没有找到可访问的需求，请尝试完整编号或其他关键词。"
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: worktime_module_css_default.requirementResults,
						children: results.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.requirementResult,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: worktime_module_css_default.requirementChoice,
								"aria-pressed": selected === item.itemKey,
								disabled,
								onClick: () => onSelect(item.itemKey),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: item.title }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
									item.itemKey,
									" · ",
									item.status || "状态未知",
									" · ",
									item.assignees.join("、") || "未设置负责人"
								] })]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, {
								itemKey: item.itemKey,
								disabled
							})]
						}, item.itemKey))
					}), truncated && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: worktime_module_css_default.help,
						children: "仅显示前 20 条，请输入更具体的标题或完整编号。"
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
						className: worktime_module_css_default.help,
						children: "新分配的 Task 由当前登录用户负责。"
					})
				]
			});
		}
		//#endregion
		//#region src/client/Worktime.tsx
		const stages = Object.keys(worktimeText.stageLabels);
		const errorText = (error) => error instanceof Error ? error.message : worktimeText.readFailed;
		async function api(path, input, signal) {
			const response = await fetch(`/api/tomato-board/worktime${path}`, {
				method: input === void 0 ? "GET" : "POST",
				headers: {
					"content-type": "application/json",
					accept: "application/json"
				},
				...input === void 0 ? {} : { body: JSON.stringify(input) },
				...signal ? { signal } : {}
			});
			if (response.status === 404) throw new Error(worktimeText.hostStale);
			let data;
			try {
				data = await response.json();
			} catch {
				throw new Error(`${worktimeText.readFailed} (${response.status})`);
			}
			if (!response.ok) throw new Error(/缺少操作单元|未知路由|Not Found/u.test(String(data.error ?? "")) ? worktimeText.hostStale : data.error || `${worktimeText.readFailed} (${response.status})`);
			return data;
		}
		const todayKey = () => dateKey(/* @__PURE__ */ new Date());
		const sorted = (units) => [...units].sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : 0);
		const daysIn = (start, end) => {
			try {
				return datesBetween(start, end).length;
			} catch {
				return 0;
			}
		};
		/** Five-week planning calendar: pick days, then one plan per requirement. */
		function Worktime({ active = true, assignee, users, onAssigneeChange, onRefresh }) {
			const pageRef = (0, react.useRef)(null);
			const notificationId = (0, react.useRef)(0);
			const [notification, setNotification] = (0, react.useState)(null);
			const dismissNotification = (0, react.useCallback)(() => setNotification(null), []);
			const notify = (0, react.useCallback)((text, error = false) => {
				setNotification({
					id: ++notificationId.current,
					text,
					error
				});
			}, []);
			const [items, setItems] = (0, react.useState)([]);
			const [anchor, setAnchor] = (0, react.useState)(todayKey);
			const [units, setUnits] = (0, react.useState)([]);
			const [archivedUnits, setArchivedUnits] = (0, react.useState)([]);
			const [history, setHistory] = (0, react.useState)([]);
			const [requirementChange, setRequirementChange] = (0, react.useState)(null);
			const [taskChange, setTaskChange] = (0, react.useState)(null);
			const mutationPending = (0, react.useRef)(false);
			const readEpoch = (0, react.useRef)(0);
			const [error, setErrorValue] = (0, react.useState)("");
			const setError = (0, react.useCallback)((value) => {
				setErrorValue(value);
				if (value) notify(value, true);
			}, [notify]);
			const [historyError, setHistoryError] = (0, react.useState)("");
			const [loading, setLoading] = (0, react.useState)(false);
			const [version, setVersion] = (0, react.useState)(0);
			const [selectedStory, setSelectedStory] = (0, react.useState)("");
			const [selection, setSelection] = (0, react.useState)(null);
			const [choosing, setChoosing] = (0, react.useState)(false);
			const [dragging, setDragging] = (0, react.useState)(false);
			const [editingKey, setEditingKey] = (0, react.useState)("");
			const [editingTask, setEditingTask] = (0, react.useState)(null);
			const [reporting, setReporting] = (0, react.useState)(false);
			const draggedTask = (0, react.useRef)(null);
			const [dragPreview, setDragPreview] = (0, react.useState)(null);
			const dragImage = (0, react.useRef)(null);
			const [saving, setSaving] = (0, react.useState)(false);
			const [message, setMessageValue] = (0, react.useState)("");
			const setMessage = (0, react.useCallback)((value) => {
				setMessageValue(value === worktimeText.taskSyncing ? value : "");
				if (value && value !== worktimeText.taskSyncing) notify(value);
				else dismissNotification();
			}, [notify, dismissNotification]);
			const selecting = (0, react.useRef)(false);
			const pending = (0, react.useRef)(null);
			const readOnlyRef = (0, react.useRef)(false);
			const justReleased = (0, react.useRef)(false);
			const start = calendarStart(anchor);
			const end = addDays(start, 34);
			const dates = (0, react.useMemo)(() => datesBetween(start, end), [start, end]);
			const requirements = (0, react.useMemo)(() => items.filter((item) => ["Story", "EnablerStory"].includes(item.itemType)), [items]);
			const range = selection ? [selection.start, selection.end].sort() : null;
			const readOnly = assignee !== "currentUser()";
			const calendarUnits = (0, react.useMemo)(() => applyRequirementChange(units, requirementChange).map((unit) => ({
				...unit,
				tasks: applyTaskChange(unit.tasks, taskChange)
			})), [
				units,
				requirementChange,
				taskChange
			]);
			const calendarHistory = (0, react.useMemo)(() => applyTaskChange(history, taskChange), [history, taskChange]);
			const [bugCounts, setBugCounts] = (0, react.useState)({});
			const bugCountRevisions = (0, react.useRef)(/* @__PURE__ */ new Map());
			const updateBugCount = (0, react.useCallback)((itemKey, count) => {
				bugCountRevisions.current.set(itemKey, (bugCountRevisions.current.get(itemKey) ?? 0) + 1);
				setBugCounts((current) => current[itemKey] === count ? current : {
					...current,
					[itemKey]: count
				});
			}, []);
			const visibleTaskKeys = (0, react.useMemo)(() => [...new Set([...calendarUnits.flatMap((unit) => unit.tasks.filter((task) => task.status !== "created")), ...calendarHistory].filter((task) => task.itemKey && task.start <= end && task.end >= start).map((task) => task.itemKey))].sort().join(","), [
				calendarUnits,
				calendarHistory,
				start,
				end
			]);
			(0, react.useEffect)(() => {
				if (!visibleTaskKeys) return;
				const controller = new AbortController();
				const keys = visibleTaskKeys.split(",");
				const revisions = new Map(keys.map((key) => [key, bugCountRevisions.current.get(key) ?? 0]));
				(async () => {
					for (let offset = 0; offset < keys.length && !controller.signal.aborted; offset += 20) try {
						const result = await api("/task-bug-counts", { itemKeys: keys.slice(offset, offset + 20) }, controller.signal);
						if (controller.signal.aborted) return;
						const fresh = Object.fromEntries(Object.entries(result.counts).filter(([key]) => revisions.get(key) === (bugCountRevisions.current.get(key) ?? 0)));
						setBugCounts((current) => ({
							...current,
							...fresh
						}));
					} catch {}
				})();
				return () => controller.abort();
			}, [visibleTaskKeys, version]);
			(0, react.useEffect)(() => {
				pending.current = selection;
			}, [selection]);
			(0, react.useEffect)(() => {
				readOnlyRef.current = readOnly;
			}, [readOnly]);
			(0, react.useEffect)(() => {
				setHistory([]);
				setUnits([]);
				setArchivedUnits([]);
				setEditingTask(null);
				setEditingKey("");
				setChoosing(false);
				setSelection(null);
				setReporting(false);
			}, [assignee]);
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				const epoch = readEpoch.current;
				setLoading(true);
				const query = encodeURIComponent(assignee);
				Promise.all([api(`?assignee=${query}`, void 0, controller.signal).then((data) => {
					if (!controller.signal.aborted && !mutationPending.current && epoch === readEpoch.current) {
						setUnits(data.units);
						setArchivedUnits(data.archivedUnits ?? []);
					}
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				}), fetch(`/api/tomato-board/items?assignee=${query}`, {
					signal: controller.signal,
					headers: { accept: "application/json" }
				}).then(async (response) => {
					const data = await response.json();
					if (!response.ok) throw new Error(data.error || worktimeText.readFailed);
					if (!controller.signal.aborted) setItems(data.items ?? []);
				})]).catch((error) => {
					if (!controller.signal.aborted && !mutationPending.current && epoch === readEpoch.current) setError(errorText(error));
				});
				return () => controller.abort();
			}, [version, assignee]);
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				setHistoryError("");
				const epoch = readEpoch.current;
				api(`/history?start=${start}&end=${end}&assignee=${encodeURIComponent(assignee)}`, void 0, controller.signal).then((data) => {
					if (controller.signal.aborted || mutationPending.current || epoch !== readEpoch.current) return;
					setHistory(data.tasks);
					if (data.truncated) setHistoryError(worktimeText.historyFailed);
				}).catch((error) => {
					if (!controller.signal.aborted && !mutationPending.current && epoch === readEpoch.current) setHistoryError(`${worktimeText.historyFailed}：${errorText(error)}`);
				});
				return () => controller.abort();
			}, [
				start,
				end,
				version,
				assignee
			]);
			(0, react.useEffect)(() => {
				if (!active) return;
				const refresh = () => {
					if (document.visibilityState === "hidden" || mutationPending.current) return;
					setVersion((value) => value + 1);
				};
				window.addEventListener("focus", refresh);
				document.addEventListener("visibilitychange", refresh);
				const timer = window.setInterval(refresh, 6e4);
				return () => {
					window.removeEventListener("focus", refresh);
					document.removeEventListener("visibilitychange", refresh);
					window.clearInterval(timer);
				};
			}, [active]);
			(0, react.useEffect)(() => {
				if (active) return;
				selecting.current = false;
				setDragging(false);
				draggedTask.current = null;
				setDragPreview(null);
			}, [active]);
			(0, react.useEffect)(() => {
				const stop = () => {
					if (!selecting.current) return;
					selecting.current = false;
					setDragging(false);
					if (readOnlyRef.current || !pending.current) return;
					justReleased.current = true;
					window.setTimeout(() => {
						justReleased.current = false;
					}, 0);
					setSelectedStory("");
					setError("");
					setChoosing(true);
				};
				window.addEventListener("pointerup", stop);
				window.addEventListener("pointercancel", stop);
				return () => {
					window.removeEventListener("pointerup", stop);
					window.removeEventListener("pointercancel", stop);
				};
			}, []);
			const beginSelection = (day) => {
				selecting.current = true;
				setDragging(true);
				setMessage("");
				setSelection({
					start: day,
					end: day
				});
			};
			const pickDay = (day) => {
				setMessage("");
				setSelection({
					start: day,
					end: day
				});
				setSelectedStory("");
				setError("");
				setChoosing(true);
			};
			const stretchSelection = (day) => {
				if (selecting.current) setSelection((current) => current ? {
					...current,
					end: day
				} : {
					start: day,
					end: day
				});
			};
			const closePicker = () => {
				setChoosing(false);
				setSelection(null);
				setSelectedStory("");
			};
			async function saveSelection(itemKey) {
				if (!range || saving) return;
				if (units.find((unit) => unit.itemKey === itemKey && unit.start === range[0] && unit.end === range[1])) {
					setEditingKey(itemKey);
					closePicker();
					setMessage(worktimeText.duplicate);
					return;
				}
				setSaving(true);
				setError("");
				try {
					await api("/unit", {
						id: crypto.randomUUID(),
						itemKey,
						start: range[0],
						end: range[1]
					});
					const fresh = await api(`?assignee=${encodeURIComponent(assignee)}`);
					setUnits(fresh.units);
					setArchivedUnits(fresh.archivedUnits ?? []);
					setEditingKey(itemKey);
					closePicker();
					setMessage(worktimeText.saved);
				} catch (error) {
					setError(errorText(error));
				} finally {
					setSaving(false);
				}
			}
			async function mutateTask(task, action, next) {
				if (readOnly || saving || mutationPending.current) throw new Error(worktimeText.taskBusy);
				if (action === "move" && (!next || !daysIn(next.start, next.end))) throw new Error(worktimeText.rangeInvalid);
				const change = action === "delete" ? {
					itemKey: task.itemKey,
					action
				} : {
					itemKey: task.itemKey,
					action,
					start: next.start,
					end: next.end
				};
				mutationPending.current = true;
				readEpoch.current += 1;
				setTaskChange(change);
				setEditingTask(null);
				setSaving(true);
				setError("");
				setMessage(worktimeText.taskSyncing);
				try {
					await api("/task", {
						itemKey: task.itemKey,
						action,
						expectedStart: task.start,
						expectedEnd: task.end,
						...next ?? {},
						...action === "delete" ? { confirm: true } : {}
					});
					setUnits((current) => current.map((unit) => ({
						...unit,
						tasks: applyTaskChange(unit.tasks, change)
					})));
					setHistory((current) => applyTaskChange(current, change));
					setMessage(action === "delete" ? worktimeText.taskDeleted : worktimeText.taskMoved);
					setVersion((value) => value + 1);
					onRefresh();
				} catch (error) {
					setMessage("");
					setError(`${worktimeText.taskRolledBack}：${errorText(error)}`);
				} finally {
					readEpoch.current += 1;
					mutationPending.current = false;
					setTaskChange(null);
					setSaving(false);
					setVersion((value) => value + 1);
				}
			}
			async function mutateRequirement(unit, change) {
				if (readOnly || saving || mutationPending.current) throw new Error(worktimeText.taskBusy);
				if (change.action === "resize" && !daysIn(change.start, change.end)) throw new Error(worktimeText.rangeInvalid);
				mutationPending.current = true;
				readEpoch.current += 1;
				setRequirementChange(change);
				setEditingKey("");
				setSaving(true);
				setError("");
				setMessage(worktimeText.taskSyncing);
				try {
					setUnits((await api("/requirement", {
						...change,
						itemKey: unit.itemKey,
						units: [{
							id: unit.id,
							revision: unit.revision
						}]
					})).units);
					setMessage(worktimeText.requirementSaved);
					setVersion((value) => value + 1);
					onRefresh();
				} catch (error) {
					setVersion((value) => value + 1);
					onRefresh();
					setMessage("");
					setError(`${worktimeText.taskRolledBack}：${errorText(error)}`);
				} finally {
					readEpoch.current += 1;
					mutationPending.current = false;
					setRequirementChange(null);
					setSaving(false);
				}
			}
			function previewRanges(source, day) {
				const active = source.task ?? source.unit;
				return calendarDragRanges([active], active, source.anchor, source.edge, day);
			}
			function updateDragPreview(day) {
				const source = draggedTask.current;
				if (!source) return;
				setDragPreview((current) => current?.target === day ? current : {
					ranges: previewRanges(source, day),
					target: day,
					kind: source.unit ? "unit" : source.task?.itemType === "跟踪任务" ? "tracking" : "task",
					invalid: !calendarDragAllowed(source.task ?? source.unit, source.edge, day)
				});
			}
			function weekDropDay(event, weekDates) {
				const bounds = event.currentTarget.getBoundingClientRect();
				return weekDates[Math.min(6, Math.max(0, Math.floor((event.clientX - bounds.left) / bounds.width * 7)))];
			}
			async function dropTask(day) {
				const source = draggedTask.current;
				draggedTask.current = null;
				setDragPreview(null);
				if (!source || source.anchor === day || readOnly) return;
				if (!calendarDragAllowed(source.task ?? source.unit, source.edge, day)) {
					setError(worktimeText.rangeInvalid);
					return;
				}
				const next = previewRanges(source, day)[0];
				const delta = Math.round((Date.parse(`${day}T12:00:00Z`) - Date.parse(`${source.anchor}T12:00:00Z`)) / 864e5);
				try {
					if (source.unit) await mutateRequirement(source.unit, source.edge === "move" ? {
						action: "move",
						id: source.unit.id,
						delta
					} : {
						action: "resize",
						id: source.unit.id,
						...next
					});
					else if (source.task) await mutateTask(source.task, "move", next);
				} catch (error) {
					setError(errorText(error));
				}
			}
			const knownKeys = new Set(calendarUnits.flatMap((unit) => unit.tasks.flatMap((task) => task.status !== "created" && task.itemKey ? [task.itemKey] : [])));
			const remote = calendarHistory.filter((task) => !knownKeys.has(task.itemKey));
			const weeks = [];
			for (let i = 0; i < dates.length; i += 7) weeks.push(dates.slice(i, i + 7));
			function beginBarDrag(event, bar, edge = "move") {
				event.stopPropagation();
				const data = bar.task ?? bar.unit;
				if (!data || !bar.anchor || readOnly || saving) {
					event.preventDefault();
					return;
				}
				const bounds = event.currentTarget.getBoundingClientRect();
				const offset = Math.min(bar.span - 1, Math.max(0, Math.floor((event.clientX - bounds.left) / bounds.width * bar.span)));
				const anchor = edge === "move" ? addDays(bar.anchor, offset) : edge === "start" ? data.start : data.end;
				draggedTask.current = {
					...bar.task ? { task: bar.task } : {},
					...bar.unit ? { unit: bar.unit } : {},
					anchor,
					edge
				};
				event.dataTransfer.effectAllowed = "move";
				event.dataTransfer.setData("text/plain", data.itemKey);
				if (!dragImage.current) {
					dragImage.current = document.createElement("canvas");
					dragImage.current.width = 1;
					dragImage.current.height = 1;
				}
				event.dataTransfer.setDragImage(dragImage.current, 0, 0);
				setDragPreview({
					ranges: previewRanges(draggedTask.current, anchor),
					target: anchor,
					kind: bar.unit ? "unit" : bar.task?.itemType === "跟踪任务" ? "tracking" : "task",
					invalid: false
				});
			}
			/** macOS-calendar style: clip each unit/task into the week, then stack overlapping bars into lanes. */
			const buildBars = (weekDates) => {
				const weekStart = weekDates[0];
				const weekEnd = weekDates[6];
				const bars = [];
				const clip = (s, e) => {
					if (!s || !e || e < weekStart || s > weekEnd) return null;
					const i = weekDates.indexOf(s < weekStart ? weekStart : s);
					const j = weekDates.indexOf(e > weekEnd ? weekEnd : e);
					return i < 0 || j < 0 ? null : {
						startCol: i + 1,
						span: j - i + 1
					};
				};
				for (const unit of calendarUnits) {
					const c = clip(unit.start, unit.end);
					if (c) bars.push({
						key: `u-${unit.id}-${weekStart}`,
						kind: "unit",
						...c,
						lane: 0,
						unit,
						anchor: unit.start < weekStart ? weekStart : unit.start,
						label: unit.title,
						tip: `${worktimeText.request} · ${unit.itemKey} · ${unit.start} ~ ${unit.end} · ${datesBetween(unit.start, unit.end).length}${worktimeText.days}`,
						onClick: () => setEditingKey(unit.itemKey)
					});
					for (const [i, task] of unit.tasks.entries()) {
						if (task.status === "created") continue;
						const tc = clip(task.start, task.end);
						if (!tc) continue;
						bars.push({
							key: `t-${unit.id}-${i}-${weekStart}`,
							kind: "task",
							...tc,
							lane: 0,
							unverified: true,
							...task.itemKey ? {
								task: {
									...task,
									itemKey: task.itemKey
								},
								anchor: task.start < weekStart ? weekStart : task.start
							} : {},
							label: task.title,
							tip: task.error || `${worktimeText.task} · ${task.start} ~ ${task.end} · ${task.days}${worktimeText.personDays}${task.itemKey ? ` · ${task.itemKey}` : ""} · ${task.status === "pending" ? worktimeText.pending : worktimeText.uncertain}`,
							onClick: () => task.itemKey ? setEditingTask({
								...task,
								itemKey: task.itemKey
							}) : setEditingKey(unit.itemKey)
						});
					}
				}
				for (const task of remote) {
					const c = clip(task.start, task.end);
					if (!c) continue;
					bars.push({
						key: `r-${task.itemKey}-${weekStart}`,
						kind: task.itemType === "跟踪任务" ? "tracking" : "task",
						...c,
						lane: 0,
						task,
						anchor: task.start < weekStart ? weekStart : task.start,
						label: task.title,
						tip: `${task.itemType || worktimeText.task} · ${task.status} · ${task.itemKey} · ${task.start} ~ ${task.end}`,
						onClick: () => setEditingTask(task)
					});
				}
				bars.sort((a, b) => a.startCol - b.startCol || b.span - a.span);
				const laneEnds = [];
				for (const bar of bars) {
					let lane = laneEnds.findIndex((laneEnd) => laneEnd < bar.startCol);
					if (lane === -1) {
						lane = laneEnds.length;
						laneEnds.push(0);
					}
					bar.lane = lane;
					laneEnds[lane] = bar.startCol + bar.span - 1;
				}
				return bars;
			};
			const editingUnits = editingKey ? sorted(calendarUnits.filter((unit) => unit.itemKey === editingKey)) : [];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: pageRef,
				className: worktime_module_css_default.page,
				style: {
					"--wt-accent": typeTone("Story"),
					"--wt-task": typeTone("Task"),
					"--wt-tracking": typeTone("跟踪任务")
				},
				children: [
					active && reporting && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskReport, {
						request: api,
						onClose: () => setReporting(false),
						onSaved: () => {
							setVersion((v) => v + 1);
							onRefresh();
						},
						onNotify: notify
					}),
					active && notification && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
						text: notification.text,
						anchor: pageRef.current,
						holdMs: notification.error ? 5e3 : 2e3,
						onDone: dismissNotification
					}, notification.id),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: worktime_module_css_default.toolbar,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.period,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h2", { children: [
								start.replaceAll("-", "."),
								" ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "—" }),
								" ",
								end.replaceAll("-", ".")
							] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: worktime_module_css_default.legend,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: worktime_module_css_default.legendChip,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { className: worktime_module_css_default.storyDot }), worktimeText.request]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: worktime_module_css_default.legendChip,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { className: worktime_module_css_default.taskDot }), worktimeText.task]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: worktime_module_css_default.legendChip,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { className: worktime_module_css_default.trackingDot }), "跟踪任务"]
									}),
									!readOnly && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: worktimeText.dayPickHint })
								]
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.navigation,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AssigneePicker, {
									users,
									value: assignee,
									onChange: onAssigneeChange,
									label: null,
									className: worktime_module_css_default.userPicker,
									currentUserName: worktimeText.currentUser,
									ariaLabel: worktimeText.switchUser
								}),
								readOnly && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: worktime_module_css_default.readOnlyTag,
									children: worktimeText.readOnlyView
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: worktime_module_css_default.navSegment,
									role: "group",
									"aria-label": "日历翻周",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: worktime_module_css_default.navSegmentBtn,
											"aria-label": worktimeText.previous,
											title: worktimeText.previous,
											onClick: () => setAnchor(addDays(anchor, -7)),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronLeft, { size: 14 })
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: worktime_module_css_default.navSegmentBtn,
											onClick: () => setAnchor(todayKey()),
											children: worktimeText.today
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: worktime_module_css_default.navSegmentBtn,
											"aria-label": worktimeText.next,
											title: worktimeText.next,
											onClick: () => setAnchor(addDays(anchor, 7)),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronRight, { size: 14 })
										})
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: worktime_module_css_default.navIconBtn,
									disabled: loading,
									title: loading ? worktimeText.loading : worktimeText.refresh,
									"aria-label": worktimeText.refresh,
									onClick: () => {
										setVersion((v) => v + 1);
										onRefresh();
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 })
								}),
								!readOnly && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: worktime_module_css_default.reportCta,
									disabled: saving,
									onClick: () => setReporting(true),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSparkles, { size: 13 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "一键报工" })]
								})
							]
						})]
					}),
					historyError && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						className: worktime_module_css_default.notice,
						children: historyError
					}),
					message && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						className: worktime_module_css_default.notice,
						children: message
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: worktime_module_css_default.calendarArea,
						"aria-label": worktimeText.dateSelection,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: `${worktime_module_css_default.previewStatus} ${dragPreview?.invalid ? worktime_module_css_default.previewDisabledStatus : ""}`,
							role: "status",
							"aria-live": "polite",
							children: dragPreview && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								dragPreview.invalid ? worktimeText.invalidDrag : worktimeText.previewRange,
								" · ",
								dragPreview.ranges.map((value) => `${value.start} — ${value.end}`).join(" / ")
							] })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: `${worktime_module_css_default.calendar} ${dragging ? worktime_module_css_default.dragging : ""} ${dragPreview ? worktime_module_css_default.previewing : ""}`,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: worktime_module_css_default.weekHeader,
								children: worktimeText.weekdays.map((day) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: worktime_module_css_default.weekday,
									children: day
								}, day))
							}), weeks.map((weekDates) => {
								const bars = buildBars(weekDates);
								const laneCount = bars.reduce((count, bar) => Math.max(count, bar.lane + 1), 0);
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: worktime_module_css_default.week,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: worktime_module_css_default.weekScroll,
										role: "region",
										"aria-label": `${weekDates[0]} — ${weekDates[6]}`,
										tabIndex: 0,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: worktime_module_css_default.weekContent,
											style: { height: `${36 + laneCount * 26}px` },
											onDragOver: (event) => {
												if (!draggedTask.current || readOnly || saving) return;
												event.preventDefault();
												const day = weekDropDay(event, weekDates);
												event.dataTransfer.dropEffect = calendarDragAllowed(draggedTask.current.task ?? draggedTask.current.unit, draggedTask.current.edge, day) ? "move" : "none";
												updateDragPreview(day);
											},
											onDrop: (event) => {
												if (!draggedTask.current || readOnly || saving) return;
												event.preventDefault();
												event.stopPropagation();
												dropTask(weekDropDay(event, weekDates));
											},
											children: [weekDates.map((day, di) => {
												const selected = range && day >= range[0] && day <= range[1];
												const previewed = dragPreview?.ranges.some((value) => value.start <= day && day <= value.end);
												const isToday = day === todayKey();
												return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: `${worktime_module_css_default.day} ${di < 2 ? worktime_module_css_default.weekend : ""}`,
													"data-highlighted": selected || previewed ? true : void 0,
													"aria-disabled": dragPreview?.invalid && dragPreview.target === day ? true : void 0,
													"data-date": day,
													onPointerDown: readOnly ? void 0 : (event) => {
														const target = event.target;
														if (event.button !== 0 || target.closest("a,input,textarea,select") || target.closest("button") && !target.closest("[data-pick]")) return;
														event.preventDefault();
														beginSelection(day);
													},
													onPointerEnter: readOnly ? void 0 : () => stretchSelection(day),
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
														type: "button",
														"data-pick": "day",
														className: worktime_module_css_default.dayNumber,
														"aria-label": day,
														"aria-pressed": !!selected,
														"aria-current": isToday ? "date" : void 0,
														disabled: readOnly,
														onClick: () => {
															if (!justReleased.current) pickDay(day);
														},
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [day.slice(5, 7), "/"] }), Number(day.slice(8))]
													})
												}, day);
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: worktime_module_css_default.events,
												children: bars.map((bar) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													type: "button",
													title: bar.tip,
													draggable: !readOnly && !saving && !!(bar.task || bar.unit),
													onDragStart: (event) => beginBarDrag(event, bar),
													onDragEnd: () => {
														draggedTask.current = null;
														setDragPreview(null);
													},
													onClick: bar.onClick,
													className: `${worktime_module_css_default.bar} ${bar.kind === "unit" ? worktime_module_css_default.barUnit : bar.unverified ? worktime_module_css_default.barUnverified : bar.kind === "tracking" ? worktime_module_css_default.barTracking : worktime_module_css_default.barTask}`,
													style: {
														gridColumn: `${bar.startCol} / span ${bar.span}`,
														gridRow: String(bar.lane + 1)
													},
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: worktime_module_css_default.barLabel,
															children: bar.label
														}),
														bar.task && (bugCounts[bar.task.itemKey] ?? 0) > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: worktime_module_css_default.taskBugBadge,
															"aria-label": `关联 ${bugCounts[bar.task.itemKey]} 个 Bug`,
															title: `关联 ${bugCounts[bar.task.itemKey]} 个 Bug`,
															children: bugCounts[bar.task.itemKey]
														}),
														!readOnly && !saving && (bar.task || bar.unit) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(bar.task ?? bar.unit).start >= weekDates[0] && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: `${worktime_module_css_default.resizeHandle} ${worktime_module_css_default.resizeStart}`,
															draggable: true,
															title: worktimeText.resizeStart,
															onDragStart: (event) => beginBarDrag(event, bar, "start"),
															onClick: (event) => event.stopPropagation()
														}), (bar.task ?? bar.unit).end <= weekDates[6] && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: `${worktime_module_css_default.resizeHandle} ${worktime_module_css_default.resizeEnd}`,
															draggable: true,
															title: worktimeText.resizeEnd,
															onDragStart: (event) => beginBarDrag(event, bar, "end"),
															onClick: (event) => event.stopPropagation()
														})] })
													]
												}, bar.key))
											})]
										})
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: worktime_module_css_default.weekHighlights,
										"aria-hidden": "true",
										children: weekDates.map((day) => {
											const selected = range && day >= range[0] && day <= range[1];
											const previewed = dragPreview?.ranges.some((value) => value.start <= day && day <= value.end);
											const previewStart = dragPreview?.ranges.some((value) => value.start === day);
											const previewEnd = dragPreview?.ranges.some((value) => value.end === day);
											const disabled = dragPreview?.invalid && (previewed || dragPreview.target === day);
											return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: `${worktime_module_css_default.highlightCell} ${selected ? worktime_module_css_default.selectedDay : ""} ${previewed ? dragPreview?.kind === "tracking" ? worktime_module_css_default.previewTrackingDay : dragPreview?.kind === "task" ? worktime_module_css_default.previewTaskDay : worktime_module_css_default.previewUnitDay : ""} ${previewStart ? worktime_module_css_default.previewStartDay : ""} ${previewEnd ? worktime_module_css_default.previewEndDay : ""} ${disabled ? worktime_module_css_default.previewDisabledDay : ""}` }, day);
										})
									})]
								}, weekDates[0]);
							})]
						})]
					}),
					active && choosing && range && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: true,
						title: worktimeText.pickTitle,
						closeLabel: worktimeText.close,
						onClose: () => {
							if (!saving) closePicker();
						},
						className: worktime_module_css_default.dialogNarrow,
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "ghost",
							disabled: saving,
							onClick: closePicker,
							children: worktimeText.cancel
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "primary",
							disabled: !selectedStory || saving,
							onClick: () => void saveSelection(selectedStory),
							children: saving ? worktimeText.saving : worktimeText.confirmPick
						})] }),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.form,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RequirementPicker, {
								items: requirements,
								selected: selectedStory,
								disabled: saving,
								request: api,
								onSelect: setSelectedStory
							}), error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: worktime_module_css_default.error,
								role: "alert",
								children: error
							})]
						})
					}),
					active && editingTask && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskEditor, {
						task: editingTask,
						readOnly,
						busy: saving,
						onClose: () => setEditingTask(null),
						onMutate: mutateTask,
						onNotify: notify,
						onBugCountChange: updateBugCount
					}, editingTask.itemKey),
					active && editingKey && editingUnits.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GroupEditor, {
						itemKey: editingKey,
						units: editingUnits,
						archivedUnits,
						onClose: () => setEditingKey(""),
						onSaved: (notice) => {
							setVersion((v) => v + 1);
							onRefresh();
							if (notice) setMessage(notice);
						}
					}, editingKey)
				]
			});
		}
		/** Native number spinners step from an empty 0.5-min input to 1 in Chromium. */
		function HalfDayInput({ id, label, value, disabled, onChange }) {
			const step = (direction) => onChange(stepHalfDays(value, direction));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: worktime_module_css_default.stageInput,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
					htmlFor: id,
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: worktime_module_css_default.halfDayStepper,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: disabled || !value,
							"aria-label": `${label}${worktimeText.decreaseHalfDay}`,
							onClick: () => step(-1),
							children: "−"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							id,
							type: "number",
							min: "0",
							step: "0.5",
							inputMode: "decimal",
							placeholder: "0",
							disabled,
							"aria-label": `${label} ${worktimeText.personDays}`,
							value,
							onChange: (event) => onChange(event.target.value),
							onKeyDown: (event) => {
								if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
								event.preventDefault();
								step(event.key === "ArrowUp" ? 1 : -1);
							}
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled,
							"aria-label": `${label}${worktimeText.increaseHalfDay}`,
							onClick: () => step(1),
							children: "＋"
						})
					]
				})]
			});
		}
		const META_CACHE_TTL_MS = 6e4;
		const metaCache = /* @__PURE__ */ new Map();
		const categoryCache = /* @__PURE__ */ new Map();
		/** One requirement is one plan: every date range it owns is allocated together. */
		function GroupEditor({ itemKey, units: initialUnits, archivedUnits: initialArchivedUnits, onClose, onSaved }) {
			const [units, setUnits] = (0, react.useState)(initialUnits);
			const [archivedUnits, setArchivedUnits] = (0, react.useState)(initialArchivedUnits);
			const historyUnits = [...units, ...archivedUnits.filter((unit) => unit.itemKey === itemKey)];
			const title = units[0]?.title || itemKey;
			const savedUnits = (0, react.useRef)(units);
			const userEditedRangesRef = (0, react.useRef)(false);
			const cachedMeta = (() => {
				const hit = metaCache.get(itemKey);
				return hit && hit.expiresAt > Date.now() ? hit.data : null;
			})();
			const [meta, setMeta] = (0, react.useState)(cachedMeta);
			const [error, setError] = (0, react.useState)("");
			const [submitting, setSubmitting] = (0, react.useState)(false);
			const [syncingTasks, setSyncingTasks] = (0, react.useState)(true);
			const [cost, setCost] = (0, react.useState)(units[0]?.cost || cachedMeta?.suggestedCost || "");
			const [team, setTeam] = (0, react.useState)(units[0]?.team || cachedMeta?.suggestedTeam || "");
			const [category, setCategory] = (0, react.useState)(units[0]?.category || "");
			const [testCategory, setTestCategory] = (0, react.useState)("");
			const [categoryState, setCategoryState] = (0, react.useState)(null);
			const [ranges, setRanges] = (0, react.useState)(() => units.map((unit) => ({
				key: unit.id,
				id: unit.id,
				revision: unit.revision,
				start: unit.start,
				end: unit.end,
				locked: unitHasCreatedTasks(unit, units)
			})));
			const [drafts, setDrafts] = (0, react.useState)(() => Object.fromEntries(stages.map((stage) => {
				return [stage, {
					days: "",
					title: taskTitle(title, stage)
				}];
			})));
			const hasCreated = historyUnits.some((unit) => unit.tasks.some((task) => task.status === "created"));
			const rangeCount = ranges.length;
			const rangesChanged = ranges.length !== savedUnits.current.length || ranges.some((range) => {
				const original = savedUnits.current.find((unit) => unit.id === range.id);
				return !original || original.start !== range.start || original.end !== range.end;
			});
			const count = (0, react.useMemo)(() => {
				const valid = ranges.filter((range) => range.start && range.end && range.end >= range.start);
				try {
					return valid.length ? availableWorktimeSlots(unitDates(valid), historyUnits.flatMap((unit) => unit.tasks), unitDates(historyUnits)).length / 2 : 0;
				} catch {
					return 0;
				}
			}, [
				ranges,
				units,
				archivedUnits,
				itemKey
			]);
			const plannedCount = (0, react.useMemo)(() => {
				const valid = ranges.filter((range) => range.start && range.end && range.end >= range.start);
				try {
					return valid.length ? unitDates(valid).length : 0;
				} catch {
					return 0;
				}
			}, [ranges]);
			const createdDays = historyUnits.flatMap((unit) => unit.tasks).filter((task) => task.status === "created").reduce((sum, task) => sum + task.days, 0);
			const total = stages.reduce((sum, stage) => sum + (Number(drafts[stage].days) || 0), 0);
			const over = total > count + 1e-6;
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				const hit = metaCache.get(itemKey);
				if (!hit || hit.expiresAt <= Date.now()) api(`/metadata?itemKey=${encodeURIComponent(itemKey)}`, void 0, controller.signal).then((data) => {
					if (controller.signal.aborted) return;
					metaCache.set(itemKey, {
						expiresAt: Date.now() + META_CACHE_TTL_MS,
						data
					});
					setMeta(data);
					setCost((current) => current || data.suggestedCost);
					setTeam((current) => current || data.suggestedTeam);
				}).catch((error) => {
					if (!controller.signal.aborted) setError(errorText(error));
				});
				setSyncingTasks(true);
				api(`?itemKey=${encodeURIComponent(itemKey)}`, void 0, controller.signal).then((snapshot) => {
					if (controller.signal.aborted) return;
					setUnits(snapshot.units);
					setArchivedUnits(snapshot.archivedUnits ?? []);
					savedUnits.current = snapshot.units;
					const lockedById = new Map(snapshot.units.map((unit) => [unit.id, {
						locked: unitHasCreatedTasks(unit, snapshot.units),
						revision: unit.revision
					}]));
					if (!userEditedRangesRef.current) setRanges(snapshot.units.map((unit) => ({
						key: unit.id,
						id: unit.id,
						revision: unit.revision,
						start: unit.start,
						end: unit.end,
						locked: lockedById.get(unit.id)?.locked
					})));
					else setRanges((current) => current.map((range) => {
						const info = range.id ? lockedById.get(range.id) : void 0;
						return info ? {
							...range,
							revision: info.revision,
							locked: info.locked
						} : range;
					}));
				}).catch((error) => {
					if (!controller.signal.aborted) setError(errorText(error));
				}).finally(() => {
					if (!controller.signal.aborted) setSyncingTasks(false);
				});
				return () => controller.abort();
			}, [itemKey, title]);
			(0, react.useEffect)(() => {
				if (!meta) return;
				const cacheKey = `${itemKey}\0${cost}`;
				const hit = categoryCache.get(cacheKey);
				if (hit && hit.expiresAt > Date.now()) {
					setCategoryState(hit.data);
					return;
				}
				const controller = new AbortController();
				api(`/categories?itemKey=${encodeURIComponent(itemKey)}&cost=${encodeURIComponent(cost)}`, void 0, controller.signal).then((data) => {
					if (controller.signal.aborted) return;
					categoryCache.set(cacheKey, {
						expiresAt: Date.now() + META_CACHE_TTL_MS,
						data
					});
					setCategoryState(data);
				}).catch(() => {
					if (!controller.signal.aborted) setCategoryState(null);
				});
				return () => controller.abort();
			}, [
				itemKey,
				cost,
				meta
			]);
			const categoryChoices = (0, react.useMemo)(() => categoryState?.categories.length ? categoryState.categories : meta?.categories ?? [], [categoryState, meta]);
			const testChoices = categoryState?.testCategories ?? [];
			(0, react.useEffect)(() => {
				if (!categoryChoices.length) return;
				setCategory((current) => categoryChoices.includes(current) ? current : categoryChoices[0]);
			}, [categoryChoices]);
			(0, react.useEffect)(() => {
				if (category !== "测试任务") setTestCategory("");
			}, [category]);
			const inputTasks = stages.filter((stage) => Number(drafts[stage].days) > 0).map((stage) => ({
				stage,
				days: Number(drafts[stage].days),
				title: drafts[stage].title
			}));
			const createBlockReasons = [
				!rangeCount && "请添加时间段",
				rangeCount > 0 && count <= 0 && (syncingTasks ? "正在核对已建工时" : "当前没有剩余可分配人天，请增加时间段"),
				syncingTasks && rangeCount > 0 && count > 0 && "正在核对已建工时",
				!meta && (error ? "Task 创建信息读取失败，请关闭弹窗后重试" : "正在读取 Task 创建信息"),
				meta && !cost && "请选择工时成本归属",
				meta && !team && "请选择所属团队",
				meta && !category && "请选择任务分类",
				meta && category === "测试任务" && testChoices.length > 0 && !testCategory && `请选择${worktimeText.testCategory}`,
				!inputTasks.length && "请至少填写一个阶段的人天",
				over && `${worktimeText.overAllocate}（${total} / ${count} 人天）`
			].filter((value) => typeof value === "string");
			const changeRange = (key, patch) => {
				userEditedRangesRef.current = true;
				setRanges((current) => current.map((range) => range.key === key ? {
					...range,
					...patch
				} : range));
			};
			/** Persist ranges first so creation always sees the exact saved revisions. */
			async function persistRanges() {
				if (!ranges.length && !rangesChanged) throw new Error(worktimeText.rangeEmpty);
				for (const range of ranges) {
					if (!range.start || !range.end) throw new Error(worktimeText.rangeIncomplete);
					if (range.end < range.start) throw new Error(worktimeText.rangeInvalid);
					datesBetween(range.start, range.end);
				}
				const data = await api("/ranges", {
					itemKey,
					units: savedUnits.current.map((unit) => ({
						id: unit.id,
						revision: unit.revision
					})),
					ranges: ranges.map((range) => ({
						id: range.id || range.key,
						start: range.start,
						end: range.end
					})),
					cost,
					team,
					category
				});
				savedUnits.current = data.units;
				const next = sorted(data.units).map((unit) => ({
					key: unit.id,
					id: unit.id,
					revision: unit.revision,
					start: unit.start,
					end: unit.end,
					locked: unitHasCreatedTasks(unit, data.units)
				}));
				setRanges(next);
				userEditedRangesRef.current = false;
				return next.filter((range) => range.id).map((range) => ({
					id: range.id,
					revision: range.revision ?? 0
				}));
			}
			async function saveRanges() {
				setSubmitting(true);
				setError("");
				try {
					await persistRanges();
					onSaved(worktimeText.saved);
					onClose();
				} catch (error) {
					setError(errorText(error));
				} finally {
					setSubmitting(false);
				}
			}
			async function create() {
				setSubmitting(true);
				setError("");
				try {
					const claims = await persistRanges();
					if (over) throw new Error(`${worktimeText.overAllocate}：${total} > ${count} ${worktimeText.personDays}`);
					const result = await api("/create", {
						units: claims,
						cost,
						team,
						category,
						...testCategory ? { testCategory } : {},
						tasks: inputTasks
					});
					if (result.error) {
						onSaved();
						setError(result.error);
					} else {
						onSaved(result.notice || worktimeText.createdMessage);
						onClose();
					}
				} catch (error) {
					setError(errorText(error));
				} finally {
					setSubmitting(false);
				}
			}
			const renderSelect = (label, value, values, change) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [label, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
				required: true,
				value,
				disabled: submitting,
				onChange: (event) => change(event.target.value),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
					value: "",
					children: worktimeText.placeholder
				}), values.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", { children: option }, option))]
			})] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open: true,
				title: `${worktimeText.edit} · ${itemKey}`,
				description: title,
				closeLabel: worktimeText.close,
				onClose: () => {
					if (!submitting) onClose();
				},
				className: worktime_module_css_default.dialog,
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "ghost",
						disabled: submitting,
						onClick: onClose,
						children: worktimeText.close
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "outline",
						disabled: submitting || !rangeCount && !rangesChanged,
						onClick: () => void saveRanges(),
						children: submitting ? worktimeText.saving : worktimeText.saveRanges
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "primary",
						disabled: submitting || syncingTasks || createBlockReasons.length > 0,
						onClick: () => void create(),
						children: submitting ? worktimeText.creating : worktimeText.create
					})
				] }),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: worktime_module_css_default.form,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.unitSummary,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: itemKey }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", { children: [
									plannedCount,
									" ",
									worktimeText.days
								] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, { itemKey })
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: worktime_module_css_default.help,
							children: [
								worktimeText.createdAllocation,
								" ",
								createdDays,
								" ",
								worktimeText.personDays,
								" · ",
								worktimeText.currentCapacity,
								" ",
								count,
								" ",
								worktimeText.personDays,
								syncingTasks ? "（核对最新工时中…）" : ""
							]
						}),
						!submitting && !syncingTasks && meta && createBlockReasons.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: worktime_module_css_default.error,
							role: "alert",
							children: [
								"暂不能创建：",
								createBlockReasons.join("；"),
								"。"
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.stageHeading,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: worktimeText.range }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: ranges.length })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: worktime_module_css_default.help,
							children: worktimeText.rangeHint
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: worktime_module_css_default.ranges,
							children: ranges.map((range, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: worktime_module_css_default.rangeRow,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										type: "date",
										"aria-label": `${worktimeText.start}${index + 1}`,
										value: range.start,
										disabled: range.locked || submitting,
										onChange: (event) => changeRange(range.key, { start: event.target.value })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "—" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										type: "date",
										"aria-label": `${worktimeText.end}${index + 1}`,
										min: range.start,
										value: range.end,
										disabled: range.locked || submitting,
										onChange: (event) => changeRange(range.key, { end: event.target.value })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
										daysIn(range.start, range.end),
										" ",
										worktimeText.days,
										range.locked ? ` · ${worktimeText.created}` : ""
									] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: submitting,
										"aria-label": `${worktimeText.deleteRange} ${index + 1}`,
										title: worktimeText.rangeDeleteHint,
										onClick: () => {
											userEditedRangesRef.current = true;
											setRanges((current) => current.filter((value) => value.key !== range.key));
										},
										children: worktimeText.deleteRange
									})
								]
							}, range.key))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: worktime_module_css_default.addRange,
							disabled: submitting,
							onClick: () => {
								userEditedRangesRef.current = true;
								setRanges((current) => [...current, {
									key: crypto.randomUUID(),
									start: "",
									end: ""
								}]);
							},
							children: worktimeText.addRange
						}),
						!meta && !error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "status",
							className: worktime_module_css_default.help,
							children: "正在读取项目与团队配置…"
						}),
						meta && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.twoColumns,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [worktimeText.project, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									readOnly: true,
									value: meta.project
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [worktimeText.sprint, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									readOnly: true,
									value: meta.sprint || worktimeText.sprintEmpty
								})] }),
								renderSelect(worktimeText.cost, cost, meta.costs, setCost),
								renderSelect(worktimeText.category, category, categoryChoices, setCategory),
								category === "测试任务" && renderSelect(worktimeText.testCategory, testCategory, testChoices, setTestCategory),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [worktimeText.owner, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									readOnly: true,
									value: meta.assigneeName
								})] }),
								renderSelect(worktimeText.team, team, meta.teams, setTeam)
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: worktime_module_css_default.help,
							children: meta.suggestionSource
						})] }),
						rangeCount > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: worktime_module_css_default.stageHeading,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: worktimeText.currentStages }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
									worktimeText.total,
									" ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: total }),
									" / ",
									count,
									" ",
									worktimeText.personDays,
									total < count - 1e-6 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										" · ",
										worktimeText.unallocated,
										" ",
										Number((count - total).toFixed(2))
									] })
								] })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: worktime_module_css_default.help,
								children: worktimeText.splitHint
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: worktime_module_css_default.stages,
								children: stages.map((stage) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: worktime_module_css_default.stageRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(HalfDayInput, {
										id: `worktime-${itemKey}-${stage}`,
										label: worktimeText.stageLabels[stage],
										value: drafts[stage].days,
										disabled: submitting,
										onChange: (days) => setDrafts((current) => ({
											...current,
											[stage]: {
												...current[stage],
												days
											}
										}))
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [worktimeText.taskTitle, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										value: drafts[stage].title,
										disabled: submitting,
										"aria-label": `${worktimeText.stageLabels[stage]} ${worktimeText.taskTitle}`,
										onChange: (event) => setDrafts((current) => ({
											...current,
											[stage]: {
												...current[stage],
												title: event.target.value
											}
										}))
									})] })]
								}, stage))
							}),
							over && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: worktime_module_css_default.error,
								role: "alert",
								children: [
									worktimeText.overAllocate,
									"：",
									total,
									" > ",
									count,
									" ",
									worktimeText.personDays
								]
							})
						] }),
						hasCreated && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: worktime_module_css_default.notice,
							children: worktimeText.locked
						}),
						historyUnits.flatMap((unit) => unit.tasks).filter((task) => task.status !== "created").map((task, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.result,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: task.title }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
									task.start,
									" — ",
									task.end,
									" · ",
									task.days,
									" ",
									worktimeText.personDays,
									" · ",
									task.status === "pending" ? worktimeText.pending : worktimeText.uncertain
								] }),
								task.itemKey && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: worktime_module_css_default.itemLink,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: task.itemKey }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, { itemKey: task.itemKey })]
								}),
								task.error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: worktime_module_css_default.error,
									children: task.error
								})
							]
						}, i)),
						error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							className: worktime_module_css_default.error,
							children: error
						})
					]
				})
			});
		}
		/** Task changes always persist to Tomato; requirement ranges stay in the calendar. */
		function TaskEditor({ task, readOnly, busy: calendarBusy, onClose, onMutate, onNotify, onBugCountChange }) {
			const [start, setStart] = (0, react.useState)(task.start);
			const [end, setEnd] = (0, react.useState)(task.end);
			const [confirmDelete, setConfirmDelete] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [linking, setLinking] = (0, react.useState)(false);
			const busy = calendarBusy || linking;
			const statusLabel = {
				created: "已创建",
				pending: "待创建",
				creating: "创建中",
				uncertain: "待核对"
			}[task.status] ?? task.status;
			async function submit(action) {
				if (action === "delete" && !confirmDelete) {
					setConfirmDelete(true);
					return;
				}
				setError("");
				try {
					await onMutate(task, action, {
						start,
						end
					});
				} catch (error) {
					setError(errorText(error));
				}
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open: true,
				title: `${task.itemType || worktimeText.task} · ${task.itemKey}`,
				description: task.title,
				closeLabel: worktimeText.close,
				onClose: () => {
					if (!busy) onClose();
				},
				className: worktime_module_css_default.taskDialog,
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "ghost",
					disabled: busy,
					onClick: onClose,
					children: worktimeText.close
				}), !readOnly && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "outline",
					disabled: busy,
					onClick: () => void submit("delete"),
					children: confirmDelete ? worktimeText.confirmDelete : worktimeText.deleteTask
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "primary",
					disabled: busy || !daysIn(start, end) || start === task.start && end === task.end,
					onClick: () => void submit("move"),
					children: busy ? worktimeText.saving : worktimeText.saveTaskDates
				})] })] }),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: worktime_module_css_default.form,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.unitSummary,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								task.days,
								" ",
								worktimeText.personDays,
								statusLabel && ` · ${statusLabel}`
							] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, { itemKey: task.itemKey })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: worktime_module_css_default.twoColumns,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [worktimeText.start, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "date",
								value: start,
								disabled: readOnly || busy,
								onChange: (event) => setStart(event.target.value)
							})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [worktimeText.end, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "date",
								min: start,
								value: end,
								disabled: readOnly || busy,
								onChange: (event) => setEnd(event.target.value)
							})] })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskBugs, {
							itemKey: task.itemKey,
							readOnly,
							disabled: calendarBusy,
							request: api,
							onBusyChange: setLinking,
							onNotify,
							onCountChange: onBugCountChange
						}),
						confirmDelete && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: worktime_module_css_default.notice,
							children: worktimeText.taskDeleteHint
						}),
						error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							className: worktime_module_css_default.error,
							children: error
						})
					]
				})
			});
		}
		//#endregion
		//#region src/client/board-cache.ts
		const prefix = "taskboard.tomatoItems.v1:";
		const textFields = [
			"itemKey",
			"title",
			"status",
			"itemType",
			"workspace",
			"workspaceKey",
			"workspaceName",
			"creator",
			"createdAt",
			"priority",
			"tomatoUrl"
		];
		function browserStorage() {
			try {
				return typeof window === "undefined" ? null : window.localStorage;
			} catch {
				return null;
			}
		}
		/** Each assignee has a separate last-successful snapshot; invalid caches never block loading. */
		function readBoardCache(assignee, storage = browserStorage()) {
			try {
				const raw = storage?.getItem(prefix + encodeURIComponent(assignee));
				if (!raw) return null;
				const value = JSON.parse(raw);
				if (!value || value.version !== 1 || typeof value.truncated !== "boolean" || !Number.isFinite(value.updatedAt) || !Array.isArray(value.items) || value.items.length > 2e4) return null;
				if (!value.items.every((item) => item && textFields.every((field) => typeof item[field] === "string") && Array.isArray(item.assignees) && item.assignees.every((owner) => typeof owner === "string"))) return null;
				return value;
			} catch {
				return null;
			}
		}
		/** Failed requests must not replace the last successful snapshot. */
		function writeBoardCache(assignee, data, storage = browserStorage()) {
			try {
				storage?.setItem(prefix + encodeURIComponent(assignee), JSON.stringify({
					...data,
					version: 1,
					updatedAt: Date.now()
				}));
			} catch {}
		}
		//#endregion
		//#region src/client/TomatoBoard.tsx
		const initialCache = readBoardCache("currentUser()");
		let state = {
			open: false,
			loading: false,
			loaded: false,
			items: initialCache?.items ?? [],
			error: null,
			successMessage: null,
			selectedItem: null,
			truncated: initialCache?.truncated ?? false,
			assignee: "currentUser()",
			showingCache: initialCache !== null
		};
		let refreshSequence = 0;
		let refreshController = null;
		const listeners = /* @__PURE__ */ new Set();
		const emit = (patch) => {
			state = {
				...state,
				...patch
			};
			for (const listener of listeners) listener();
		};
		const subscribe = (listener) => {
			listeners.add(listener);
			return () => listeners.delete(listener);
		};
		const snapshot = () => state;
		const TOMATO_ITEM_KEY_PATTERN = /^\[([A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*-\d+)\]/u;
		const TOMATO_STATUS_ORDER = [
			"新建",
			"Bugfix",
			"修复中",
			"开发中",
			"待测试",
			"测试中",
			"测试通过",
			"已完成",
			"已取消",
			"延期解决",
			"测试完成",
			"待开发",
			"不修复",
			"已挂起"
		];
		const TOMATO_FILTER_BLACKLIST_KEY = "taskboard.tomatoFilterBlacklist.v1";
		const TOMATO_SEARCH_KEY = "taskboard.tomatoSearch.v1";
		const TOMATO_SESSION_LINKS_KEY = "taskboard.tomatoSessionLinks.v1";
		const TOMATO_MUTED_ITEMS_KEY = "taskboard.tomatoMutedItems.v1";
		const TOMATO_LANE_ORDER_KEY = "taskboard.tomatoLaneOrder.v1";
		function readLaneOrder() {
			try {
				const value = JSON.parse(window.localStorage.getItem(TOMATO_LANE_ORDER_KEY) ?? "{}");
				return {
					head: typeof value?.head === "string" ? value.head : null,
					next: value?.next && typeof value.next === "object" ? value.next : {}
				};
			} catch {
				return {
					head: null,
					next: {}
				};
			}
		}
		function laneOrderValues(order) {
			const values = [];
			const seen = /* @__PURE__ */ new Set();
			let current = order.head;
			while (current && !seen.has(current) && values.length < 1e3) {
				values.push(current);
				seen.add(current);
				current = order.next[current] ?? null;
			}
			return values;
		}
		function createLaneOrder(values) {
			const next = {};
			values.forEach((value, index) => {
				next[value] = values[index + 1] ?? null;
			});
			return {
				head: values[0] ?? null,
				next
			};
		}
		function applyLaneOrder(statuses, order) {
			const available = new Set(statuses);
			const tracked = laneOrderValues(order).filter((status) => available.has(status));
			const trackedSet = new Set(tracked);
			return [...tracked, ...statuses.filter((status) => !trackedSet.has(status))];
		}
		function readSessionLinks() {
			try {
				const value = JSON.parse(window.localStorage.getItem(TOMATO_SESSION_LINKS_KEY) ?? "{}");
				return value && typeof value === "object" ? value : {};
			} catch {
				return {};
			}
		}
		function linkedSessionId(itemKey) {
			const value = readSessionLinks()[itemKey];
			return typeof value === "string" && value ? value : "";
		}
		function saveSessionLink(itemKey, sessionId) {
			const links = readSessionLinks();
			links[itemKey] = sessionId;
			window.localStorage.setItem(TOMATO_SESSION_LINKS_KEY, JSON.stringify(links));
		}
		function readFilterBlacklist() {
			try {
				const value = JSON.parse(window.localStorage.getItem(TOMATO_FILTER_BLACKLIST_KEY) ?? "{}");
				return {
					types: new Set(Array.isArray(value?.types) ? value.types.filter((item) => typeof item === "string") : []),
					statuses: new Set(Array.isArray(value?.statuses) ? value.statuses.filter((item) => typeof item === "string") : []),
					workspaces: new Set(Array.isArray(value?.workspaces) ? value.workspaces.filter((item) => typeof item === "string") : [])
				};
			} catch {
				return {
					types: /* @__PURE__ */ new Set(),
					statuses: /* @__PURE__ */ new Set(),
					workspaces: /* @__PURE__ */ new Set()
				};
			}
		}
		function readMutedItems() {
			try {
				const value = JSON.parse(window.localStorage.getItem(TOMATO_MUTED_ITEMS_KEY) ?? "[]");
				return new Set(Array.isArray(value) ? value.filter((item) => typeof item === "string") : []);
			} catch {
				return /* @__PURE__ */ new Set();
			}
		}
		function readSearch() {
			try {
				return window.localStorage.getItem(TOMATO_SEARCH_KEY) ?? "";
			} catch {
				return "";
			}
		}
		function saveSearch(value) {
			try {
				if (value) window.localStorage.setItem(TOMATO_SEARCH_KEY, value);
				else window.localStorage.removeItem(TOMATO_SEARCH_KEY);
			} catch {}
		}
		async function refresh(assignee = "currentUser()") {
			const sequence = ++refreshSequence;
			refreshController?.abort();
			const controller = new AbortController();
			refreshController = controller;
			const cached = readBoardCache(assignee);
			const changedOwner = state.assignee !== assignee;
			emit({
				loading: true,
				error: null,
				successMessage: null,
				assignee,
				selectedItem: null,
				showingCache: changedOwner ? cached !== null : state.items.length > 0 || cached !== null,
				...changedOwner || !state.items.length ? {
					items: cached?.items ?? [],
					truncated: cached?.truncated ?? false,
					showingCache: cached !== null
				} : {}
			});
			try {
				const query = new URLSearchParams({ assignee });
				const response = await fetch(`/api/tomato-board/items?${query}`, {
					signal: controller.signal,
					headers: { accept: "application/json" }
				});
				const body = await response.json();
				if (!response.ok) throw new Error(body.error || `请求失败 (${response.status})`);
				if (sequence !== refreshSequence || controller.signal.aborted) return;
				if (!Array.isArray(body.items)) throw new Error("番茄事项返回格式异常");
				writeBoardCache(assignee, {
					items: body.items,
					truncated: body.truncated === true
				});
				emit({
					items: body.items,
					truncated: body.truncated === true,
					loaded: true,
					showingCache: false,
					successMessage: `已刷新 ${body.items.length} 条事项`
				});
			} catch (error) {
				if (sequence === refreshSequence && !controller.signal.aborted) emit({ error: error instanceof Error ? error.message : "番茄事项读取失败" });
			} finally {
				if (sequence === refreshSequence) {
					emit({ loading: false });
					refreshController = null;
				}
			}
		}
		function dismissSuccessMessage() {
			emit({ successMessage: null });
		}
		function closeWorkbench(ctx) {
			refreshSequence += 1;
			refreshController?.abort();
			refreshController = null;
			emit({
				open: false,
				loading: false,
				selectedItem: null,
				loaded: false,
				error: null,
				successMessage: null
			});
			ctx.layout.selectPanel(null);
		}
		function TomatoBoardSidebarIcon({ size = 18 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTomatoBadge, { size });
		}
		function TomatoBoardTopbarAction({ openWorkbench }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				className: tomato_board_module_css_default.topbarAction,
				type: "button",
				title: "打开番茄工作台",
				onClick: openWorkbench,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: tomato_board_module_css_default.tomatoIcon,
					"aria-hidden": "true",
					children: "T"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "番茄工作台" })]
			});
		}
		function CreateConversationDialog({ ctx, item }) {
			const [workspaceId, setWorkspaceId] = (0, react.useState)("");
			const [workspaceMenuOpen, setWorkspaceMenuOpen] = (0, react.useState)(false);
			const [creating, setCreating] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(null);
			const workspaces = (0, react.useSyncExternalStore)((listener) => ctx.workspaces.list.subscribe(listener), () => ctx.workspaces.list.getSnapshot(), () => ctx.workspaces.list.getSnapshot());
			const selectedWorkspace = workspaces.items.find((workspace) => workspace.workspaceId === workspaceId);
			async function createConversation() {
				if (!selectedWorkspace || creating) return;
				setCreating(true);
				setError(null);
				try {
					const createdSessionId = await ctx.sessions.create({ workspaceId: selectedWorkspace.workspaceId });
					const session = ctx.sessions.binding(createdSessionId)?.session;
					if (!session) throw new Error("新建对话未能在 Harness 中加载");
					const title = `[${item.itemKey}] ${item.title}`;
					const renamed = await session.rename(title);
					if (!renamed.ok) throw new Error(`对话标题设置失败：${renamed.error.message}`);
					const prompt = [
						`请处理番茄事项 ${item.itemKey}。`,
						`标题：${item.title}`,
						`类型：${item.itemType || "未设置"}`,
						`状态：${item.status || "未设置"}`,
						`优先级：${item.priority || "未设置"}`
					].join("\n");
					const prompted = await session.prompt([{
						type: "text",
						text: prompt
					}], "queue");
					if (!prompted.ok) throw new Error(`事项上下文写入失败：${prompted.error.message}`);
					saveSessionLink(item.itemKey, createdSessionId);
					ctx.sessions.open(createdSessionId);
					closeWorkbench(ctx);
				} catch (reason) {
					setError(reason instanceof Error ? reason.message : "Harness 对话创建失败");
				} finally {
					setCreating(false);
				}
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open: true,
				onClose: () => emit({ selectedItem: null }),
				title: "选择处理该事项的仓库",
				closeLabel: "关闭",
				description: item.title,
				className: tomato_board_module_css_default.createDialog,
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "ghost",
					onClick: () => emit({ selectedItem: null }),
					children: "取消"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "primary",
					disabled: !selectedWorkspace || creating,
					onClick: () => void createConversation(),
					children: creating ? "正在创建…" : "创建并进入对话"
				})] }),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: tomato_board_module_css_default.dialogBody,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: item.itemKey }),
						error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: tomato_board_module_css_default.error,
							role: "alert",
							children: error
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
							open: workspaceMenuOpen,
							portal: true,
							items: workspaces.items.map((workspace) => ({
								id: workspace.workspaceId,
								label: workspace.title
							})),
							selectedId: workspaceId || void 0,
							onSelect: (id) => {
								setWorkspaceId(id);
								setWorkspaceMenuOpen(false);
							},
							onClose: () => setWorkspaceMenuOpen(false),
							anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								className: tomato_board_module_css_default.workspaceTrigger,
								variant: "outline",
								"aria-haspopup": "menu",
								"aria-expanded": workspaceMenuOpen,
								onClick: () => setWorkspaceMenuOpen((open) => !open),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: selectedWorkspace?.title ?? "选择 Harness 项目…" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "⌄"
								})]
							})
						}),
						selectedWorkspace ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: selectedWorkspace.path }) : null
					]
				})
			});
		}
		function displayCreatorName(raw) {
			const trimmed = raw.trim();
			const match = /^(.+?)\([^)]+\)$/u.exec(trimmed);
			return match ? match[1].trim() : trimmed;
		}
		function statusDotColor(status) {
			if (/已完成|测试通过|测试完成|已关闭|已上线/u.test(status)) return "#34c759";
			if (/开发中|修复中|Bugfix|进行中/u.test(status)) return "#ff9500";
			if (/待测试|测试中|核对/u.test(status)) return "#5856d6";
			if (/新建|待开发|待处理/u.test(status)) return "#007aff";
			return "#8e8e93";
		}
		function priorityTone(label) {
			if (label === "P0") return "#ff3b30";
			if (label === "P1") return "#ff9500";
			if (label === "P2") return "#007aff";
		}
		const TAB_META = {
			board: {
				label: "事项看板",
				subtitle: "按状态泳道管理事项与对话联动"
			},
			worktime: {
				label: worktimeText.title,
				subtitle: "需求排期、工时分配与每周报工"
			},
			pr: {
				label: "PR 助手",
				subtitle: "多仓库评审、升级文档与冲突处理"
			},
			team: {
				label: "团队管理",
				subtitle: "迭代故事点与 Task 人天分布"
			}
		};
		function TomatoBoardPanel({ ctx, hostMode = "harness", initialTab = "board", externalControl, onItemSelect, onManageWorkspaces, onPrAntigravityAction }) {
			const isAntigravity = hostMode === "antigravity";
			const board = (0, react.useSyncExternalStore)(subscribe, snapshot, snapshot);
			const workbenchRef = (0, react.useRef)(null);
			const filterMenuRef = (0, react.useRef)(null);
			const searchInputRef = (0, react.useRef)(null);
			const [page, setPage] = (0, react.useState)(initialTab);
			const [visitedTabs, setVisitedTabs] = (0, react.useState)({
				pr: initialTab === "pr",
				team: initialTab === "team",
				worktime: initialTab === "worktime"
			});
			const [teamToolbar, setTeamToolbar] = (0, react.useState)(null);
			const [search, setSearch] = (0, react.useState)(readSearch);
			const [blacklist, setBlacklist] = (0, react.useState)(readFilterBlacklist);
			const [mutedItems, setMutedItems] = (0, react.useState)(readMutedItems);
			const [copyNotice, setCopyNotice] = (0, react.useState)(null);
			const [selectedAssignee, setSelectedAssignee] = (0, react.useState)(() => state.assignee);
			const [filterDirectory, setFilterDirectory] = (0, react.useState)({
				users: [],
				workspaces: []
			});
			const [directoryVersion, setDirectoryVersion] = (0, react.useState)(0);
			const [laneOrder, setLaneOrder] = (0, react.useState)(readLaneOrder);
			const [draggedLane, setDraggedLane] = (0, react.useState)(null);
			const [dropLane, setDropLane] = (0, react.useState)(null);
			const laneElements = (0, react.useRef)(/* @__PURE__ */ new Map());
			const previousLanePositions = (0, react.useRef)(/* @__PURE__ */ new Map());
			const sessions = (0, react.useSyncExternalStore)((listener) => ctx.sessions.list.subscribe(listener), () => ctx.sessions.list.getSnapshot(), () => ctx.sessions.list.getSnapshot());
			const lastControlSeq = (0, react.useRef)(0);
			(0, react.useEffect)(() => {
				emit({
					open: true,
					loaded: false,
					error: null
				});
				return () => {
					refreshSequence += 1;
					refreshController?.abort();
					refreshController = null;
					emit({
						open: false,
						loading: false,
						selectedItem: null,
						loaded: false,
						error: null,
						successMessage: null
					});
				};
			}, []);
			(0, react.useEffect)(() => {
				if (!externalControl || externalControl.seq === lastControlSeq.current) return;
				lastControlSeq.current = externalControl.seq;
				if (externalControl.tab) {
					const nextTab = externalControl.tab;
					setPage(nextTab);
					if (nextTab !== "board") setVisitedTabs((current) => ({
						...current,
						[nextTab]: true
					}));
				}
				if (typeof externalControl.search === "string") {
					setSearch(externalControl.search);
					saveSearch(externalControl.search);
				}
				if (externalControl.assignee) {
					const nextAssignee = externalControl.assignee;
					setSelectedAssignee(nextAssignee);
					refresh(nextAssignee);
				} else if (externalControl.refresh) refresh(selectedAssignee);
			}, [externalControl, selectedAssignee]);
			(0, react.useEffect)(() => {
				if (board.open && !board.loaded && !board.loading && !board.error) refresh(selectedAssignee);
			}, [
				board.error,
				board.loaded,
				board.loading,
				board.open,
				selectedAssignee
			]);
			(0, react.useEffect)(() => {
				if (!board.open) return;
				fetch("/api/tomato-board/filters", { headers: { accept: "application/json" } }).then((response) => response.ok ? response.json() : Promise.reject(/* @__PURE__ */ new Error(`HTTP ${response.status}`))).then((value) => setFilterDirectory(value)).catch(() => {});
			}, [board.open, directoryVersion]);
			(0, react.useEffect)(() => {
				if (isAntigravity) return;
				let currentSession = ctx.sessions.list.getSnapshot().current;
				const unsubscribe = ctx.sessions.list.subscribe(() => {
					const nextSession = ctx.sessions.list.getSnapshot().current;
					if (nextSession === currentSession) return;
					currentSession = nextSession;
					closeWorkbench(ctx);
				});
				const closeOnSessionClick = (event) => {
					if (event.button !== 0 || !(event.target instanceof Element)) return;
					if (workbenchRef.current?.contains(event.target)) return;
					if (event.target.closest("[role=\"dialog\"], [role=\"menu\"]")) return;
					const row = event.target.closest("[role=\"treeitem\"][aria-selected]");
					if (!row) return;
					const control = event.target.closest("button, a, input, select, textarea, [role=\"button\"]");
					if (control && control !== row) return;
					closeWorkbench(ctx);
				};
				document.addEventListener("click", closeOnSessionClick);
				return () => {
					unsubscribe();
					document.removeEventListener("click", closeOnSessionClick);
				};
			}, [isAntigravity]);
			(0, react.useEffect)(() => {
				const closeFilterMenu = (event) => {
					const menu = filterMenuRef.current;
					if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
				};
				const closeFilterMenuOnEscape = (event) => {
					if (event.key === "Escape" && filterMenuRef.current?.open) filterMenuRef.current.open = false;
				};
				document.addEventListener("pointerdown", closeFilterMenu, true);
				document.addEventListener("keydown", closeFilterMenuOnEscape);
				return () => {
					document.removeEventListener("pointerdown", closeFilterMenu, true);
					document.removeEventListener("keydown", closeFilterMenuOnEscape);
				};
			}, []);
			(0, react.useLayoutEffect)(() => {
				const previous = previousLanePositions.current;
				if (previous.size === 0) return;
				if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
					previous.clear();
					return;
				}
				for (const [status, element] of laneElements.current) {
					const before = previous.get(status);
					if (!before) continue;
					const after = element.getBoundingClientRect();
					const deltaX = before.left - after.left;
					const deltaY = before.top - after.top;
					if (deltaX || deltaY) element.animate([{ transform: `translate(${deltaX}px, ${deltaY}px)` }, { transform: "translate(0, 0)" }], {
						duration: 240,
						easing: "cubic-bezier(.2,.8,.2,1)"
					});
				}
				previous.clear();
			}, [laneOrder]);
			function openItem(item) {
				if (onItemSelect) {
					onItemSelect(item);
					return;
				}
				const stored = linkedSessionId(item.itemKey);
				const titlePrefix = `[${item.itemKey}]`;
				const hasConversation = (id) => sessions.byId[id]?.blank === false;
				const discovered = sessions.ids.find((id) => {
					const summary = sessions.byId[id];
					return (summary?.title?.startsWith(titlePrefix) === true || summary?.displayTitle?.startsWith(titlePrefix) === true) && hasConversation(id);
				});
				const associated = stored && hasConversation(stored) ? stored : discovered;
				if (associated) {
					saveSessionLink(item.itemKey, associated);
					ctx.sessions.open(associated);
					closeWorkbench(ctx);
					return;
				}
				emit({ selectedItem: item });
			}
			const normalizedSearch = search.trim().toLowerCase();
			const filteredItems = board.items.filter((item) => !blacklist.types.has(item.itemType) && !blacklist.statuses.has(item.status) && !blacklist.workspaces.has(item.workspaceKey) && !blacklist.workspaces.has(item.workspaceName) && (!normalizedSearch || [
				item.itemKey,
				item.title,
				item.itemType,
				item.status,
				item.workspaceKey,
				item.workspaceName,
				item.creator,
				item.assignees.join(" "),
				item.priority
			].join(" ").toLowerCase().includes(normalizedSearch)));
			const typeOptions = [...new Set(board.items.map((item) => item.itemType).filter(Boolean))].sort((left, right) => left.localeCompare(right));
			const statusOptions = applyLaneOrder([...new Set([...TOMATO_STATUS_ORDER, ...board.items.map((item) => item.status).filter((status) => !TOMATO_STATUS_ORDER.includes(status))])], laneOrder);
			const workspaceOptions = (() => {
				const entries = /* @__PURE__ */ new Map();
				for (const item of board.items) {
					const value = item.workspaceKey || item.workspaceName || item.workspace;
					if (!value) continue;
					const label = item.workspaceName && item.workspaceKey && item.workspaceName !== item.workspaceKey ? `${item.workspaceName} (${item.workspaceKey})` : value;
					if (!entries.has(value)) entries.set(value, {
						value,
						label
					});
				}
				return [...entries.values()];
			})();
			const defaultStatuses = [...new Set([...TOMATO_STATUS_ORDER.filter((status) => filteredItems.some((item) => item.status === status)), ...filteredItems.map((item) => item.status).filter((status) => !TOMATO_STATUS_ORDER.includes(status))])];
			const statuses = applyLaneOrder(defaultStatuses, laneOrder);
			const persistBlacklist = (next) => {
				window.localStorage.setItem(TOMATO_FILTER_BLACKLIST_KEY, JSON.stringify({
					types: [...next.types],
					statuses: [...next.statuses],
					workspaces: [...next.workspaces]
				}));
				return next;
			};
			const toggleBlacklist = (kind, value) => setBlacklist((current) => {
				const nextValues = new Set(current[kind]);
				if (nextValues.has(value)) nextValues.delete(value);
				else nextValues.add(value);
				return persistBlacklist({
					...current,
					[kind]: nextValues
				});
			});
			const setWorkspaceFilterAll = (visible) => setBlacklist((current) => persistBlacklist({
				...current,
				workspaces: visible ? /* @__PURE__ */ new Set() : new Set(workspaceOptions.map((option) => option.value))
			}));
			const toggleMutedItem = (itemKey) => setMutedItems((current) => {
				const next = new Set(current);
				if (next.has(itemKey)) next.delete(itemKey);
				else next.add(itemKey);
				window.localStorage.setItem(TOMATO_MUTED_ITEMS_KEY, JSON.stringify([...next]));
				return next;
			});
			const moveLane = (dragged, target, after) => {
				if (dragged === target) return;
				previousLanePositions.current = new Map([...laneElements.current].map(([status, element]) => [status, element.getBoundingClientRect()]));
				setLaneOrder((current) => {
					const visible = applyLaneOrder(defaultStatuses, current).filter((status) => status !== dragged);
					const targetIndex = visible.indexOf(target);
					visible.splice(targetIndex + (after ? 1 : 0), 0, dragged);
					const previousTracked = laneOrderValues(current);
					const trackedSet = new Set([
						...previousTracked,
						dragged,
						target
					]);
					const hiddenTracked = previousTracked.filter((status) => !visible.includes(status));
					const next = createLaneOrder([...visible.filter((status) => trackedSet.has(status)), ...hiddenTracked]);
					window.localStorage.setItem(TOMATO_LANE_ORDER_KEY, JSON.stringify(next));
					return next;
				});
			};
			(0, react.useEffect)(() => {
				if (!board.open && !isAntigravity) return;
				const onShortcut = (event) => {
					if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
						if (page === "board") {
							event.preventDefault();
							searchInputRef.current?.focus();
							searchInputRef.current?.select();
						}
					}
				};
				window.addEventListener("keydown", onShortcut);
				return () => window.removeEventListener("keydown", onShortcut);
			}, [
				board.open,
				isAntigravity,
				page
			]);
			return (() => {
				const activeFilterCount = (blacklist.types.size > 0 ? 1 : 0) + (blacklist.statuses.size > 0 ? 1 : 0) + (blacklist.workspaces.size > 0 ? 1 : 0) + (selectedAssignee !== "currentUser()" ? 1 : 0);
				const hasAnyFilter = activeFilterCount > 0 || search.trim().length > 0;
				const selectedAssigneeName = selectedAssignee === "currentUser()" ? "我负责的" : filterDirectory.users.find((user) => user.username === selectedAssignee)?.name ?? selectedAssignee;
				const switchTab = (next) => {
					setPage(next);
					if (next !== "board") setVisitedTabs((current) => ({
						...current,
						[next]: true
					}));
				};
				const resetAllFilters = () => {
					setSearch("");
					saveSearch("");
					setBlacklist(persistBlacklist({
						types: /* @__PURE__ */ new Set(),
						statuses: /* @__PURE__ */ new Set(),
						workspaces: /* @__PURE__ */ new Set()
					}));
					if (selectedAssignee !== "currentUser()") {
						setSelectedAssignee("currentUser()");
						refresh("currentUser()");
					}
				};
				const navItems = [
					{
						id: "board",
						label: "事项看板",
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconKanban, { size: 16 }),
						badge: filteredItems.length
					},
					{
						id: "worktime",
						label: worktimeText.title,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCalendar, { size: 16 })
					},
					{
						id: "pr",
						label: "PR 助手",
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconGitPullRequest, { size: 16 })
					},
					{
						id: "team",
						label: "团队管理",
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconUsers, { size: 16 })
					}
				];
				const tabSubtitle = page === "board" ? `${filteredItems.length} 项 · ${statuses.length} 个状态列${selectedAssignee !== "currentUser()" ? ` · ${selectedAssigneeName}` : ""}` : TAB_META[page].subtitle;
				const boardControls = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: tomato_board_module_css_default.searchField,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSearch, {
								size: 14,
								className: tomato_board_module_css_default.searchIcon
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								ref: searchInputRef,
								type: "search",
								value: search,
								onChange: (event) => {
									const value = event.target.value;
									setSearch(value);
									saveSearch(value);
								},
								placeholder: "搜索标题、编号或类型…",
								"aria-label": "搜索标题或 tag"
							}),
							search ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: tomato_board_module_css_default.searchClear,
								"aria-label": "清除搜索",
								onClick: () => {
									setSearch("");
									saveSearch("");
									searchInputRef.current?.focus();
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClearX, { size: 12 })
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("kbd", {
								className: tomato_board_module_css_default.kbd,
								children: "⌘K"
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
						ref: filterMenuRef,
						className: tomato_board_module_css_default.filterMenu,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", {
							className: activeFilterCount > 0 ? tomato_board_module_css_default.filterTriggerActive : void 0,
							"aria-label": "空间、负责人、类型和状态筛选",
							title: "空间、负责人、类型和状态筛选",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSliders, { size: 14 }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: tomato_board_module_css_default.filterLabel,
									children: "筛选"
								}),
								activeFilterCount > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {
									className: tomato_board_module_css_default.filterBadge,
									children: activeFilterCount
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: tomato_board_module_css_default.filterPopover,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkspaceFilterRow, {
									options: workspaceOptions,
									hidden: blacklist.workspaces,
									onToggle: (value) => toggleBlacklist("workspaces", value),
									onSetAll: setWorkspaceFilterAll
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AssigneePicker, {
									users: filterDirectory.users,
									value: selectedAssignee,
									onChange: (value) => {
										setSelectedAssignee(value);
										refresh(value);
									}
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FilterRow, {
									label: "类型",
									options: typeOptions,
									hidden: blacklist.types,
									onToggle: (value) => toggleBlacklist("types", value)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FilterRow, {
									label: "状态",
									options: statusOptions,
									hidden: blacklist.statuses,
									onToggle: (value) => toggleBlacklist("statuses", value)
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "toolbar",
						size: "sm",
						className: tomato_board_module_css_default.headerIconButton,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
						title: "刷新番茄事项",
						"aria-label": "刷新番茄事项",
						disabled: board.loading,
						onClick: () => {
							refresh(selectedAssignee);
							setDirectoryVersion((value) => value + 1);
						}
					})
				] });
				const antigravityTopbarControls = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [page === "team" && teamToolbar, page === "board" && boardControls] });
				const harnessHeaderControls = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "toolbar",
					size: "sm",
					className: tomato_board_module_css_default.headerIconButton,
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClose, { size: 14 }),
					title: "关闭番茄工作台",
					"aria-label": "关闭番茄工作台",
					onClick: () => closeWorkbench(ctx)
				});
				const contentArea = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					visitedTabs.pr && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: tomato_board_module_css_default.tabPanel,
						hidden: page !== "pr",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PrAssistant, {
							active: page === "pr",
							ctx,
							close: () => closeWorkbench(ctx),
							hostMode,
							...onManageWorkspaces ? { onManageWorkspaces } : {},
							...onPrAntigravityAction ? { onAntigravityAction: onPrAntigravityAction } : {}
						})
					}),
					visitedTabs.team && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `${tomato_board_module_css_default.tabPanel} ${!isAntigravity ? tomato_board_module_css_default.teamTabPanel : ""}`,
						hidden: page !== "team",
						children: [!isAntigravity && teamToolbar ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: tomato_board_module_css_default.boardSubbar,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: tomato_board_module_css_default.boardSubbarSummary,
								children: TAB_META.team.subtitle
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: tomato_board_module_css_default.actions,
								children: teamToolbar
							})]
						}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TeamManagement, {
							active: page === "team",
							toolbarTarget: setTeamToolbar,
							onOpenItem: openItem
						})]
					}),
					visitedTabs.worktime && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: tomato_board_module_css_default.tabPanel,
						hidden: page !== "worktime",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Worktime, {
							active: page === "worktime",
							assignee: selectedAssignee,
							users: filterDirectory.users,
							onAssigneeChange: (value) => {
								setSelectedAssignee(value);
								refresh(value);
							},
							onRefresh: () => {
								refresh(selectedAssignee);
							}
						}, selectedAssignee)
					}),
					page === "board" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						!isAntigravity && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: tomato_board_module_css_default.boardSubbar,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: tomato_board_module_css_default.boardSubbarSummary,
								children: tabSubtitle
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: tomato_board_module_css_default.actions,
								children: boardControls
							})]
						}),
						board.successMessage && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
							text: board.successMessage,
							anchor: workbenchRef.current,
							holdMs: 1500,
							onDone: dismissSuccessMessage
						}),
						copyNotice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
							text: copyNotice.text,
							anchor: workbenchRef.current,
							holdMs: 1800,
							onDone: () => setCopyNotice(null)
						}, copyNotice.id),
						hasAnyFilter && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: tomato_board_module_css_default.activeFilterBar,
							role: "status",
							children: [
								selectedAssignee !== "currentUser()" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: tomato_board_module_css_default.activeChip,
									onClick: () => {
										setSelectedAssignee("currentUser()");
										refresh("currentUser()");
									},
									children: [
										"负责人：",
										selectedAssigneeName,
										" ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClearX, { size: 11 })
									]
								}),
								search.trim() && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: tomato_board_module_css_default.activeChip,
									onClick: () => {
										setSearch("");
										saveSearch("");
									},
									children: [
										"关键词：",
										search.trim(),
										" ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClearX, { size: 11 })
									]
								}),
								blacklist.types.size > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: tomato_board_module_css_default.activeChip,
									onClick: () => setBlacklist((c) => persistBlacklist({
										...c,
										types: /* @__PURE__ */ new Set()
									})),
									children: [
										"已隐藏类型 ",
										blacklist.types.size,
										" 项 ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClearX, { size: 11 })
									]
								}),
								blacklist.statuses.size > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: tomato_board_module_css_default.activeChip,
									onClick: () => setBlacklist((c) => persistBlacklist({
										...c,
										statuses: /* @__PURE__ */ new Set()
									})),
									children: [
										"已隐藏状态 ",
										blacklist.statuses.size,
										" 项 ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClearX, { size: 11 })
									]
								}),
								blacklist.workspaces.size > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: tomato_board_module_css_default.activeChip,
									onClick: () => setWorkspaceFilterAll(true),
									children: [
										"空间 ",
										workspaceOptions.length - blacklist.workspaces.size,
										"/",
										workspaceOptions.length,
										" ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClearX, { size: 11 })
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: tomato_board_module_css_default.resetFilterBtn,
									onClick: resetAllFilters,
									children: "重置全部"
								})
							]
						}),
						board.error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: tomato_board_module_css_default.error,
							role: "alert",
							children: board.error
						}),
						board.showingCache && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: tomato_board_module_css_default.notice,
							role: "status",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: `${tomato_board_module_css_default.statusDot} ${board.loading ? tomato_board_module_css_default.statusDotPulse : tomato_board_module_css_default.statusDotWarn}` }), board.loading ? "正在显示上次缓存，后台同步最新事项中…" : "当前显示上次缓存，刷新成功后会自动更新。"]
						}),
						board.loading && board.items.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: tomato_board_module_css_default.emptyState,
							role: "status",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: tomato_board_module_css_default.spinner }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "正在读取番茄事项…" })]
						}),
						board.truncated && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: tomato_board_module_css_default.notice,
							role: "status",
							children: [
								"事项数量已达配置上限，当前仅展示前 ",
								board.items.length,
								" 条。"
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: tomato_board_module_css_default.board,
							children: [statuses.map((status) => {
								const items = filteredItems.filter((item) => item.status === status).sort((left, right) => right.createdAt.localeCompare(left.createdAt));
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
									ref: (element) => {
										if (element) laneElements.current.set(status, element);
										else laneElements.current.delete(status);
									},
									className: `${tomato_board_module_css_default.lane} ${draggedLane === status ? tomato_board_module_css_default.laneDragging : ""} ${dropLane?.status === status ? dropLane.after ? tomato_board_module_css_default.laneDropAfter : tomato_board_module_css_default.laneDropBefore : ""}`,
									"aria-labelledby": `tomato-lane-${status}`,
									onDragOver: (event) => {
										if (!draggedLane || draggedLane === status) return;
										event.preventDefault();
										const bounds = event.currentTarget.getBoundingClientRect();
										setDropLane({
											status,
											after: event.clientX >= bounds.left + bounds.width / 2
										});
									},
									onDrop: (event) => {
										event.preventDefault();
										if (draggedLane && dropLane?.status === status) moveLane(draggedLane, status, dropLane.after);
										setDraggedLane(null);
										setDropLane(null);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
										className: tomato_board_module_css_default.laneHeader,
										draggable: true,
										title: "拖拽调整泳道顺序",
										onDragStart: (event) => {
											event.dataTransfer.effectAllowed = "move";
											event.dataTransfer.setData("text/plain", status);
											const lane = event.currentTarget.parentElement;
											if (lane) {
												const bounds = lane.getBoundingClientRect();
												event.dataTransfer.setDragImage(lane, Math.min(Math.max(event.clientX - bounds.left, 0), bounds.width), Math.min(Math.max(event.clientY - bounds.top, 0), bounds.height));
											}
											setDraggedLane(status);
										},
										onDragEnd: () => {
											setDraggedLane(null);
											setDropLane(null);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: tomato_board_module_css_default.laneTitleWrap,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: tomato_board_module_css_default.laneStatusDot,
												style: { background: statusDotColor(status) }
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
												id: `tomato-lane-${status}`,
												children: status
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: tomato_board_module_css_default.laneCount,
											children: items.length
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: tomato_board_module_css_default.cards,
										children: items.map((item) => {
											const isMuted = mutedItems.has(item.itemKey);
											const prio = priorityLabel(item.priority);
											const prioColor = priorityTone(prio);
											const creatorName = item.creator ? displayCreatorName(item.creator) : "";
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
												className: `${tomato_board_module_css_default.card} ${isMuted ? tomato_board_module_css_default.cardMuted : ""}`,
												tabIndex: 0,
												role: "button",
												onMouseDown: (event) => {
													if (event.button === 0) event.preventDefault();
												},
												onClick: () => openItem(item),
												onKeyDown: (event) => {
													if (event.key === "Enter" || event.key === " ") {
														event.preventDefault();
														openItem(item);
													}
												},
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														className: tomato_board_module_css_default.cardTopline,
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: tomato_board_module_css_default.cardIdentity,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																className: tomato_board_module_css_default.key,
																children: item.itemKey
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
																className: tomato_board_module_css_default.copyButton,
																variant: "ghost",
																size: "sm",
																title: "复制事项编号",
																"aria-label": `复制事项编号 ${item.itemKey}`,
																onClick: async (event) => {
																	event.stopPropagation();
																	const copied = await (0, _deepseek_ai_dsh_client_ui_primitives.writeClipboard)(item.itemKey);
																	dismissSuccessMessage();
																	setCopyNotice((current) => ({
																		id: (current?.id ?? 0) + 1,
																		text: copied ? `已复制 ${item.itemKey}` : "复制失败，请手动复制事项编号"
																	}));
																},
																onKeyDown: (event) => event.stopPropagation(),
																children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopy, { size: 13 })
															})]
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: tomato_board_module_css_default.cardButtons,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
																className: tomato_board_module_css_default.muteButton,
																variant: "ghost",
																size: "sm",
																title: isMuted ? "取消置灰" : "置灰标记",
																"aria-label": isMuted ? `取消置灰 ${item.itemKey}` : `置灰 ${item.itemKey}`,
																"aria-pressed": isMuted,
																onClick: (event) => {
																	event.stopPropagation();
																	toggleMutedItem(item.itemKey);
																},
																onKeyDown: (event) => event.stopPropagation(),
																children: isMuted ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEye, { size: 13 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEyeOff, { size: 13 })
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, {
																itemKey: item.itemKey,
																tomatoUrl: item.tomatoUrl
															})]
														})]
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
														className: tomato_board_module_css_default.cardTitle,
														children: item.title
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														className: tomato_board_module_css_default.cardFooter,
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: tomato_board_module_css_default.cardMeta,
															children: [
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, {
																	tone: typeTone(item.itemType),
																	children: item.itemType
																}),
																item.priority && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, {
																	tone: prioColor,
																	title: "优先级",
																	children: prio
																}),
																(item.workspaceName || item.workspaceKey) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, {
																	title: "空间",
																	children: item.workspaceName && item.workspaceKey && item.workspaceName !== item.workspaceKey ? item.workspaceName : item.workspaceKey || item.workspaceName
																})
															]
														}), creatorName && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: tomato_board_module_css_default.cardCreator,
															title: item.creator,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
																className: tomato_board_module_css_default.creatorDot,
																"aria-hidden": "true",
																children: creatorName.slice(0, 1)
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: creatorName })]
														})]
													})
												]
											}, item.itemKey);
										})
									})]
								}, status);
							}), !board.loading && !board.error && statuses.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: tomato_board_module_css_default.emptyState,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconKanban, { size: 28 }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "当前没有可显示的番茄事项" }),
									hasAnyFilter && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: tomato_board_module_css_default.resetFilterBtn,
										onClick: resetAllFilters,
										children: "重置筛选条件"
									})
								]
							})]
						})
					] }) : null,
					board.selectedItem ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CreateConversationDialog, {
						ctx,
						item: board.selectedItem
					}) : null
				] });
				if (isAntigravity) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					ref: workbenchRef,
					className: `${tomato_board_module_css_default.workbench} ${tomato_board_module_css_default.shell}`,
					"aria-label": "Tomato Studio",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
						className: tomato_board_module_css_default.sidebar,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: tomato_board_module_css_default.brand,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: tomato_board_module_css_default.brandMark,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconBrandTomato, { size: 20 })
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: tomato_board_module_css_default.brandText,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: tomato_board_module_css_default.brandTitle,
										children: "Tomato Studio"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: tomato_board_module_css_default.brandSub,
										children: "Gitee Team · 番茄"
									})]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("nav", {
								className: tomato_board_module_css_default.navList,
								"aria-label": "Tomato Studio 导航",
								children: navItems.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `${tomato_board_module_css_default.navItem} ${page === item.id ? tomato_board_module_css_default.navItemActive : ""}`,
									"aria-current": page === item.id ? "page" : void 0,
									onClick: () => switchTab(item.id),
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: tomato_board_module_css_default.navIcon,
											children: item.icon
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: item.label }),
										item.badge !== void 0 && item.badge > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: tomato_board_module_css_default.navBadge,
											children: item.badge
										})
									]
								}, item.id))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: tomato_board_module_css_default.sidebarFooter,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: tomato_board_module_css_default.footerRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: `${tomato_board_module_css_default.statusDot} ${board.loading || board.showingCache ? tomato_board_module_css_default.statusDotWarn : ""}` }), board.loading ? "同步中…" : board.showingCache ? "缓存视图" : "已连接番茄"] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("kbd", {
										className: tomato_board_module_css_default.kbd,
										children: "⌘K"
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: tomato_board_module_css_default.footerAssignee,
									title: selectedAssigneeName,
									children: selectedAssigneeName
								})]
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: tomato_board_module_css_default.main,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
								className: tomato_board_module_css_default.topbar,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: tomato_board_module_css_default.topbarTitleWrap,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", { children: TAB_META[page].label }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: tomato_board_module_css_default.topbarSub,
										children: tabSubtitle
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: tomato_board_module_css_default.actions,
									children: antigravityTopbarControls
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("nav", {
								className: tomato_board_module_css_default.compactNav,
								"aria-label": "Tomato Studio 页面",
								children: navItems.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `${tomato_board_module_css_default.compactTab} ${page === item.id ? tomato_board_module_css_default.compactTabActive : ""}`,
									"aria-current": page === item.id ? "page" : void 0,
									onClick: () => switchTab(item.id),
									children: [item.icon, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: item.label })]
								}, item.id))
							}),
							contentArea
						]
					})]
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					ref: workbenchRef,
					className: tomato_board_module_css_default.workbench,
					"aria-label": "番茄工作台",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: tomato_board_module_css_default.header,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: tomato_board_module_css_default.headerBrand,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: tomato_board_module_css_default.brandMarkSmall,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconBrandTomato, { size: 16 })
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", { children: "番茄工作台" })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("nav", {
								className: tomato_board_module_css_default.pageTabs,
								"aria-label": "番茄工作台页面",
								children: navItems.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-current": page === item.id ? "page" : void 0,
									onClick: () => switchTab(item.id),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: tomato_board_module_css_default.segIcon,
										children: item.icon
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: item.label })]
								}, item.id))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: tomato_board_module_css_default.actions,
								children: harnessHeaderControls
							})
						]
					}), contentArea]
				});
			})();
		}
		const PRIORITY_LABELS = {
			"69e65065-4b34-4109-bca9-0154e548554a": "P0",
			"8f7912a5-9176-4a79-a269-2269ac42b5a2": "P1",
			"ca8c3e43-3e7b-444d-8940-d0967d944921": "P2",
			"ec31e4c1-b55b-479d-be97-86d5f7bf38ef": "P2",
			"1a3e1092-7d70-42ee-ad38-0e8d953c4c23": "P3",
			"faae52da-28c8-46fc-96dd-db9cdb28b557": "P4"
		};
		const priorityLabel = (value) => PRIORITY_LABELS[value] ?? value;
		function FilterRow({ label, options, hidden, onToggle }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: tomato_board_module_css_default.filterRow,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: options.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, {
					interactive: true,
					pressed: !hidden.has(option),
					tone: label === "类型" ? typeTone(option) : void 0,
					onClick: () => onToggle(option),
					children: option
				}, option)) })]
			});
		}
		const WORKSPACE_SELECT_ALL = "workspace:select-all";
		const WORKSPACE_SELECT_NONE = "workspace:select-none";
		/** Multi-select workspace dropdown composed on the shared Menu primitive. */
		function WorkspaceFilterRow({ options, hidden, onToggle, onSetAll }) {
			const [open, setOpen] = (0, react.useState)(false);
			const rootRef = (0, react.useRef)(null);
			const visibleValues = options.filter((option) => !hidden.has(option.value)).map((option) => option.value);
			const summary = options.length === 0 ? "暂无空间" : hidden.size === 0 ? `全部空间 · ${options.length}` : visibleValues.length === 0 ? "未选择空间" : `已选空间 ${visibleValues.length} / ${options.length}`;
			(0, react.useEffect)(() => {
				if (!open) return;
				const onKey = (event) => {
					if (event.key === "Escape") {
						event.stopPropagation();
						setOpen(false);
					}
				};
				const root = rootRef.current;
				root?.addEventListener("keydown", onKey, true);
				return () => root?.removeEventListener("keydown", onKey, true);
			}, [open]);
			const items = options.map((option) => ({
				id: option.value,
				label: option.label
			}));
			const footer = [{
				id: WORKSPACE_SELECT_ALL,
				label: "全部显示"
			}, {
				id: WORKSPACE_SELECT_NONE,
				label: "全部隐藏"
			}];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: tomato_board_module_css_default.filterRow,
				ref: rootRef,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "空间" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: tomato_board_module_css_default.workspaceSelect,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
						open,
						items,
						footer,
						selectedIds: visibleValues,
						onSelect: (id) => {
							if (id === WORKSPACE_SELECT_ALL) onSetAll(true);
							else if (id === WORKSPACE_SELECT_NONE) onSetAll(false);
							else onToggle(id);
						},
						onClose: () => {
							setOpen(false);
						},
						anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: tomato_board_module_css_default.workspaceTrigger,
							"aria-expanded": open,
							title: summary,
							onClick: () => {
								setOpen(!open);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: summary }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
								className: tomato_board_module_css_default.workspaceChevron,
								"aria-hidden": true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronDown, {})
							})]
						})
					})
				})]
			});
		}
		function TomatoConversationShortcut({ ctx, sessionId, useSessions }) {
			const itemKey = useSessions((state) => {
				const summary = state.byId[sessionId];
				const title = summary?.title ?? summary?.displayTitle ?? "";
				const match = TOMATO_ITEM_KEY_PATTERN.exec(title)?.[1]?.trim();
				if (!match) return "";
				return linkedSessionId(match) === sessionId ? match : "";
			});
			const [menuOpen, setMenuOpen] = (0, react.useState)(false);
			const [loading, setLoading] = (0, react.useState)(false);
			const [transitioning, setTransitioning] = (0, react.useState)(false);
			const [transitionState, setTransitionState] = (0, react.useState)({
				currentStatus: "",
				tomatoUrl: "",
				transitions: []
			});
			const [transitionError, setTransitionError] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				if (!itemKey) return;
				const controller = new AbortController();
				setLoading(true);
				setTransitionError(null);
				setTransitionState({
					currentStatus: "",
					tomatoUrl: "",
					transitions: []
				});
				fetch(`/api/tomato-board/transitions/${encodeURIComponent(itemKey)}`, {
					headers: { accept: "application/json" },
					signal: controller.signal
				}).then(async (response) => {
					const body = await response.json();
					if (!response.ok) throw new Error(body.error || `请求失败 (${response.status})`);
					setTransitionState({
						currentStatus: body.currentStatus || "",
						tomatoUrl: body.tomatoUrl || "",
						transitions: body.transitions ?? []
					});
				}).catch((error) => {
					if (error instanceof Error && error.name === "AbortError") return;
					setTransitionError(error instanceof Error ? error.message : "番茄流转状态读取失败");
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, [itemKey]);
			if (!itemKey) return null;
			async function transitionTo(transitionName) {
				if (transitioning) return;
				setMenuOpen(false);
				setTransitioning(true);
				setTransitionError(null);
				try {
					const query = new URLSearchParams({ transition: transitionName });
					const response = await fetch(`/api/tomato-board/transition/${encodeURIComponent(itemKey)}?${query}`, {
						method: "POST",
						headers: { accept: "application/json" }
					});
					const body = await response.json();
					if (!response.ok) {
						const selected = transitionState.transitions.find((transition) => transition.transition === transitionName);
						const failure = [
							body.error,
							body.details?.stderr,
							body.details?.stdout
						].filter(Boolean).join("\n");
						const requiredFieldsMissing = /字段.{0,24}必填|必填.{0,24}字段|流转前需填写/u.test(failure);
						if (selected?.targetStatus === "待测试" && requiredFieldsMissing) {
							const session = ctx.sessions.binding(sessionId)?.session;
							if (!session) throw new Error("当前 Harness 对话未加载，无法交给 AI 继续处理");
							const prompt = [
								`番茄事项 ${itemKey} 流转到「待测试」失败，CLI 提示存在必填字段缺失。`,
								"请先读取番茄事项详情，并结合当前对话和仓库代码进行分析。",
								"基于证据补齐并回读确认以下字段：根因分析、RD引入原因分析、原因描述、修复版本、解决方案。",
								"不要编造业务事实；证据不足时先向我确认。",
								"只有这些字段已经持久化且回读一致后，才能重新执行「修复完成」流转到「待测试」，最后再次回读状态验证。",
								`CLI 失败信息：${failure || "未返回具体原因"}`
							].join("\n");
							const prompted = await session.prompt([{
								type: "text",
								text: prompt
							}], "queue");
							if (!prompted.ok) throw new Error(`无法把流转任务交给 AI：${prompted.error.message}`);
							setTransitionError("必填字段缺失，已交给当前对话中的 AI 分析并继续处理");
							return;
						}
						throw new Error(failure || `请求失败 (${response.status})`);
					}
					const transitionsResponse = await fetch(`/api/tomato-board/transitions/${encodeURIComponent(itemKey)}`, { headers: { accept: "application/json" } });
					const transitionsBody = await transitionsResponse.json();
					if (!transitionsResponse.ok) throw new Error(transitionsBody.error || `状态刷新失败 (${transitionsResponse.status})`);
					setTransitionState({
						currentStatus: transitionsBody.currentStatus || body.currentStatus || "",
						tomatoUrl: transitionsBody.tomatoUrl || "",
						transitions: transitionsBody.transitions ?? []
					});
				} catch (error) {
					setTransitionError(error instanceof Error ? error.message : "番茄事项流转失败");
				} finally {
					setTransitioning(false);
				}
			}
			const availableTransitions = transitionState.transitions.filter((transition) => !transition.disabled);
			const delegatedToAgent = transitionError?.startsWith("必填字段缺失") === true;
			const transitionTitle = transitionError ? delegatedToAgent ? transitionError : `番茄流转失败：${transitionError}` : loading ? "正在查询番茄事项状态" : availableTransitions.length === 0 ? `当前状态「${transitionState.currentStatus || "未知"}」没有可用流转` : `当前状态：${transitionState.currentStatus || "未知"}`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
				open: menuOpen,
				portal: true,
				align: "end",
				items: transitionState.transitions.map((transition) => ({
					id: transition.transition,
					label: `流转到 ${transition.targetStatus}`,
					disabled: transition.disabled
				})),
				onSelect: (transitionName) => void transitionTo(transitionName),
				onClose: () => setMenuOpen(false),
				anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "toolbar",
					size: "sm",
					className: tomato_board_module_css_default.transitionTrigger,
					title: transitionTitle,
					"aria-label": transitionTitle,
					"aria-haspopup": "menu",
					"aria-expanded": menuOpen,
					disabled: loading || transitioning || availableTransitions.length === 0,
					onClick: () => setMenuOpen((open) => !open),
					children: transitioning || delegatedToAgent || transitionError ? transitioning ? "正在流转…" : delegatedToAgent ? "AI 已接手" : "流转失败" : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: tomato_board_module_css_default.transitionCaption,
							children: "状态"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: transitionState.currentStatus || "查询中…" }),
						availableTransitions.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: tomato_board_module_css_default.transitionDivider,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: tomato_board_module_css_default.transitionAction,
								children: "流转"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronDown, { className: tomato_board_module_css_default.transitionChevron })
						] }) : null
					] })
				})
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoLinkButton, {
				itemKey,
				tomatoUrl: transitionState.tomatoUrl,
				disabled: !transitionState.tomatoUrl
			})] });
		}
		const inject = [
			"slots",
			"layout",
			"sessions",
			"workspaces",
			"remote",
			"remote.session"
		];
		function apply(ctx) {
			ctx.slots.inject("main", () => ctx.slots.register({
				name: "main",
				key: "tomato-board",
				id: "tomato-board-panel",
				label: () => "番茄工作台"
			}, () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoBoardPanel, { ctx })));
			const openWorkbench = () => {
				ctx.layout.selectPanel("tomato-board");
			};
			ctx.slots.inject("conversation.session.header.actions", () => ctx.slots.register({
				name: "conversation.session.header.actions",
				id: "tomato-shortcut",
				order: 12
			}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoConversationShortcut, {
				...props,
				ctx
			})));
			ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
				name: "sidebar.panellist",
				id: "tomato-board",
				order: 35,
				label: () => "番茄工作台"
			}, TomatoBoardSidebarIcon));
			ctx.slots.inject("conversation.session.header.actions", () => ctx.slots.register({
				name: "conversation.session.header.actions",
				id: "tomato-board-topbar",
				order: 11
			}, () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TomatoBoardTopbarAction, { openWorkbench })));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map