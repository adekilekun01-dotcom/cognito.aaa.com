import { c as createLucideIcon, r as reactExports, w as useComposedRefs, j as jsxRuntimeExports, l as cn, B as Button, f as Skeleton, h as formatCredits, a6 as useIsAdmin, _ as Link } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DE75RLbW.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { L as Label } from "./label-B14oj15a.js";
import { h as useLayoutEffect2, e as useControllableState, P as Primitive, c as composeEventHandlers, b as createContextScope } from "./index-J5z73MEJ.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { a4 as useAdminAllCategories, a5 as useAdminUpsertCategory, a6 as useAdminDeleteCategory, u as usePlatformMessaging, a7 as useAdminSetMessaging, Z as useRewardConfig, a8 as useAdminUpdateRewardConfig } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { P as Plus } from "./plus-BTgTsu7G.js";
import { P as Pen } from "./pen-CjXDftqc.js";
import { T as Trash2 } from "./trash-2-SuJnzrR7.js";
import { R as RefreshCw } from "./refresh-cw-GygaPJYa.js";
import { C as Check } from "./check-B4fk2YEy.js";
import { S as Save } from "./save-Bjt9BlJf.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CJ2RJk33.js";
import { T as TriangleAlert } from "./triangle-alert-BVKT4AeT.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { Z as Zap } from "./zap-QUhxfTNG.js";
import { M as MessageSquare } from "./message-square-DzgUS4Ka.js";
import "./index-CDsEZQfh.js";
import "./index-CnFvKwj6.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode);
function usePrevious(value) {
  const ref = reactExports.useRef({ value, previous: value });
  return reactExports.useMemo(() => {
    if (ref.current.value !== value) {
      ref.current.previous = ref.current.value;
      ref.current.value = value;
    }
    return ref.current.previous;
  }, [value]);
}
function useSize(element) {
  const [size, setSize] = reactExports.useState(void 0);
  useLayoutEffect2(() => {
    if (element) {
      setSize({ width: element.offsetWidth, height: element.offsetHeight });
      const resizeObserver = new ResizeObserver((entries) => {
        if (!Array.isArray(entries)) {
          return;
        }
        if (!entries.length) {
          return;
        }
        const entry = entries[0];
        let width;
        let height;
        if ("borderBoxSize" in entry) {
          const borderSizeEntry = entry["borderBoxSize"];
          const borderSize = Array.isArray(borderSizeEntry) ? borderSizeEntry[0] : borderSizeEntry;
          width = borderSize["inlineSize"];
          height = borderSize["blockSize"];
        } else {
          width = element.offsetWidth;
          height = element.offsetHeight;
        }
        setSize({ width, height });
      });
      resizeObserver.observe(element, { box: "border-box" });
      return () => resizeObserver.unobserve(element);
    } else {
      setSize(void 0);
    }
  }, [element]);
  return size;
}
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
const EMPTY_FORM = {
  name: "",
  description: "",
  rewardRate: "10",
  icon: "📊",
  displayOrder: "1",
  isActive: true
};
function validateForm(form) {
  if (!form.name.trim()) return "Name is required.";
  if (!form.description.trim()) return "Description is required.";
  const rate = Number(form.rewardRate);
  if (Number.isNaN(rate) || rate < 0)
    return "Reward rate must be a non-negative number.";
  const order = Number(form.displayOrder);
  if (Number.isNaN(order) || order < 1)
    return "Display order must be at least 1.";
  return null;
}
function CategoryEditor() {
  const { data: categories = [], isLoading } = useAdminAllCategories();
  const upsert = useAdminUpsertCategory();
  const deleteCat = useAdminDeleteCategory();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editingId, setEditingId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [formError, setFormError] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setDialogOpen(true);
  }
  function openEdit(cat) {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      description: cat.description,
      rewardRate: String(Number(cat.rewardRate)),
      icon: cat.icon,
      displayOrder: String(Number(cat.displayOrder)),
      isActive: cat.isActive
    });
    setFormError(null);
    setDialogOpen(true);
  }
  function handleSave() {
    const err = validateForm(form);
    if (err) {
      setFormError(err);
      return;
    }
    upsert.mutate(
      {
        id: editingId !== null ? editingId : void 0,
        name: form.name.trim(),
        description: form.description.trim(),
        rewardRate: BigInt(Math.round(Number(form.rewardRate))),
        icon: form.icon.trim(),
        displayOrder: BigInt(Math.round(Number(form.displayOrder))),
        isActive: form.isActive
      },
      {
        onSuccess: () => {
          ue.success(editingId ? "Category updated." : "Category created.");
          setDialogOpen(false);
        },
        onError: () => ue.error("Failed to save category.")
      }
    );
  }
  function handleDelete() {
    if (!deleteTarget) return;
    deleteCat.mutate(deleteTarget.id, {
      onSuccess: () => {
        ue.success(`"${deleteTarget.name}" deleted.`);
        setDeleteTarget(null);
      },
      onError: () => ue.error("Failed to delete category.")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "admin.cms.categories.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Contribution Categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Manage data categories users can contribute to." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: openCreate,
          className: "gap-2 bg-accent text-accent-foreground hover:opacity-90",
          "data-ocid": "admin.cms.categories.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
            "Add Category"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-subtle", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: Array.from({ length: 3 }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14" }, i)) }) : categories.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "p-10 text-center text-muted-foreground text-sm",
        "data-ocid": "admin.cms.categories.empty_state",
        children: 'No categories yet. Click "Add Category" to create the first one.'
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium", children: "Icon" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium hidden md:table-cell", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium", children: "Rate" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium", children: "Order" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: categories.map((cat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "hover:bg-muted/10 transition-colors",
          "data-ocid": `admin.cms.categories.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-lg", children: cat.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: cat.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell max-w-xs truncate", children: cat.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-mono text-secondary", children: [
              formatCredits(cat.rewardRate),
              " cr"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center text-muted-foreground", children: String(cat.displayOrder) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: cat.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary/10 text-secondary border-secondary/30 text-xs", children: "Active" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-muted-foreground text-xs",
                children: "Inactive"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => openEdit(cat),
                  className: "h-7 w-7 p-0 text-muted-foreground hover:text-foreground",
                  "data-ocid": `admin.cms.categories.edit_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 13 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => setDeleteTarget(cat),
                  className: "h-7 w-7 p-0 text-muted-foreground hover:text-destructive",
                  "data-ocid": `admin.cms.categories.delete_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                }
              )
            ] }) })
          ]
        },
        cat.id
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "bg-card border-border max-w-md",
        "data-ocid": "admin.cms.categories.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: editingId ? "Edit Category" : "New Category" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            formError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2",
                "data-ocid": "admin.cms.categories.field_error",
                children: formError
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-name", className: "text-xs", children: "Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "cat-name",
                    value: form.name,
                    onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                    placeholder: "e.g. Sleep Patterns",
                    className: "bg-background border-input",
                    "data-ocid": "admin.cms.categories.name.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-icon", className: "text-xs", children: "Icon" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "cat-icon",
                    value: form.icon,
                    onChange: (e) => setForm((f) => ({ ...f, icon: e.target.value })),
                    placeholder: "😴",
                    className: "bg-background border-input text-center text-lg",
                    "data-ocid": "admin.cms.categories.icon.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-desc", className: "text-xs", children: "Description *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "cat-desc",
                  value: form.description,
                  onChange: (e) => setForm((f) => ({ ...f, description: e.target.value })),
                  placeholder: "What kind of data users contribute in this category...",
                  rows: 3,
                  className: "bg-background border-input resize-none",
                  "data-ocid": "admin.cms.categories.description.textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-rate", className: "text-xs", children: "Reward Rate (credits) *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "cat-rate",
                    type: "number",
                    min: "0",
                    value: form.rewardRate,
                    onChange: (e) => setForm((f) => ({ ...f, rewardRate: e.target.value })),
                    className: "bg-background border-input",
                    "data-ocid": "admin.cms.categories.reward_rate.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-order", className: "text-xs", children: "Display Order *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "cat-order",
                    type: "number",
                    min: "1",
                    value: form.displayOrder,
                    onChange: (e) => setForm((f) => ({ ...f, displayOrder: e.target.value })),
                    className: "bg-background border-input",
                    "data-ocid": "admin.cms.categories.display_order.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-muted/20 rounded-lg px-3 py-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Active" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Visible to contributors" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  checked: form.isActive,
                  onCheckedChange: (v) => setForm((f) => ({ ...f, isActive: v })),
                  "data-ocid": "admin.cms.categories.active.switch"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setDialogOpen(false),
                "data-ocid": "admin.cms.categories.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleSave,
                disabled: upsert.isPending,
                className: "bg-accent text-accent-foreground hover:opacity-90",
                "data-ocid": "admin.cms.categories.submit_button",
                children: upsert.isPending ? "Saving…" : editingId ? "Save Changes" : "Create Category"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-card border-border max-w-sm",
            "data-ocid": "admin.cms.categories.delete.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-destructive", children: "Delete Category" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Are you sure you want to delete",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: deleteTarget == null ? void 0 : deleteTarget.name }),
                "? This action cannot be undone."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setDeleteTarget(null),
                    "data-ocid": "admin.cms.categories.delete.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "destructive",
                    onClick: handleDelete,
                    disabled: deleteCat.isPending,
                    "data-ocid": "admin.cms.categories.delete.confirm_button",
                    children: deleteCat.isPending ? "Deleting…" : "Delete"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const DEFAULT_KEYS = [
  "heroHeadline",
  "heroSubheading",
  "valueProp1Title",
  "valueProp1Desc",
  "valueProp2Title",
  "valueProp2Desc",
  "valueProp3Title",
  "valueProp3Desc",
  "howItWorksStep1",
  "howItWorksStep2",
  "howItWorksStep3",
  "howItWorksStep4"
];
function toLabel(key) {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim();
}
function isMultiline(key) {
  return key.toLowerCase().includes("desc") || key.toLowerCase().includes("step") || key.toLowerCase().includes("subheading");
}
function MessagingEditor() {
  const { data: messaging, isLoading } = usePlatformMessaging();
  const setMsg = useAdminSetMessaging();
  const [localValues, setLocalValues] = reactExports.useState({});
  const [savingKeys, setSavingKeys] = reactExports.useState(/* @__PURE__ */ new Set());
  const [savedKeys, setSavedKeys] = reactExports.useState(/* @__PURE__ */ new Set());
  reactExports.useEffect(() => {
    if (messaging) {
      const map = {};
      for (const [k, v] of messaging) {
        map[k] = v;
      }
      for (const key of DEFAULT_KEYS) {
        if (!(key in map)) map[key] = "";
      }
      setLocalValues(map);
    } else {
      const defaults = {};
      for (const key of DEFAULT_KEYS) defaults[key] = "";
      setLocalValues(defaults);
    }
  }, [messaging]);
  const allKeys = messaging ? [
    ...DEFAULT_KEYS,
    ...Array.from(
      new Set(
        messaging.map(([k]) => k).filter((k) => !DEFAULT_KEYS.includes(k))
      )
    )
  ] : DEFAULT_KEYS;
  function handleSave(key) {
    const value = localValues[key] ?? "";
    setSavingKeys((s) => new Set(s).add(key));
    setMsg.mutate(
      { key, value },
      {
        onSuccess: () => {
          setSavingKeys((s) => {
            const n = new Set(s);
            n.delete(key);
            return n;
          });
          setSavedKeys((s) => new Set(s).add(key));
          ue.success(`"${toLabel(key)}" saved.`);
          setTimeout(
            () => setSavedKeys((s) => {
              const n = new Set(s);
              n.delete(key);
              return n;
            }),
            2500
          );
        },
        onError: () => {
          setSavingKeys((s) => {
            const n = new Set(s);
            n.delete(key);
            return n;
          });
          ue.error(`Failed to save "${toLabel(key)}".`);
        }
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "admin.cms.messaging.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Platform Messaging" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Edit copy shown to users across the platform. Save each field individually." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl shadow-subtle overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-6", children: Array.from({ length: 6 }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: allKeys.map((key, idx) => {
      const multiline = isMultiline(key);
      const isSaving = savingKeys.has(key);
      const isSaved = savedKeys.has(key);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "p-4 flex flex-col gap-2",
          "data-ocid": `admin.cms.messaging.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: `msg-${key}`,
                  className: "text-xs font-semibold text-foreground",
                  children: [
                    toLabel(key),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-muted-foreground font-normal font-mono text-[10px]", children: key })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: isSaved ? "outline" : "ghost",
                  disabled: isSaving,
                  onClick: () => handleSave(key),
                  className: isSaved ? "h-7 px-3 gap-1.5 text-xs border-secondary/30 text-secondary" : "h-7 px-3 gap-1.5 text-xs text-accent",
                  "data-ocid": `admin.cms.messaging.save_button.${idx + 1}`,
                  children: [
                    isSaving ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 11, className: "animate-spin" }) : isSaved ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 11 }) : null,
                    isSaving ? "Saving…" : isSaved ? "Saved" : "Save"
                  ]
                }
              )
            ] }),
            multiline ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: `msg-${key}`,
                rows: 2,
                value: localValues[key] ?? "",
                onChange: (e) => setLocalValues((v) => ({ ...v, [key]: e.target.value })),
                className: "bg-background border-input resize-none text-sm",
                placeholder: `Enter ${toLabel(key).toLowerCase()}…`,
                "data-ocid": `admin.cms.messaging.textarea.${idx + 1}`
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: `msg-${key}`,
                rows: 1,
                value: localValues[key] ?? "",
                onChange: (e) => setLocalValues((v) => ({ ...v, [key]: e.target.value })),
                className: "bg-background border-input resize-none text-sm",
                placeholder: `Enter ${toLabel(key).toLowerCase()}…`,
                "data-ocid": `admin.cms.messaging.input.${idx + 1}`
              }
            )
          ]
        },
        key
      );
    }) }) })
  ] });
}
function bpsToLabel(bps) {
  const multiplier = Number(bps) / 1e4;
  return `x${multiplier.toFixed(1)}`;
}
const FIELDS = [
  {
    key: "baseReward",
    label: "Base Reward (credits)",
    hint: "Default reward per approved contribution",
    min: 0
  },
  {
    key: "bronzeMultiplierBps",
    label: "Bronze Multiplier (basis points)",
    hint: "10000 bps = x1.0",
    min: 1
  },
  {
    key: "silverMultiplierBps",
    label: "Silver Multiplier (basis points)",
    hint: "12000 bps = x1.2",
    min: 1
  },
  {
    key: "goldMultiplierBps",
    label: "Gold Multiplier (basis points)",
    hint: "15000 bps = x1.5",
    min: 1
  },
  {
    key: "silverThreshold",
    label: "Silver Threshold (contributions)",
    hint: "Contributions needed to reach Silver tier",
    min: 1
  },
  {
    key: "goldThreshold",
    label: "Gold Threshold (contributions)",
    hint: "Contributions needed to reach Gold tier",
    min: 1
  }
];
function validate(form) {
  for (const field of FIELDS) {
    const val = Number(form[field.key]);
    if (Number.isNaN(val)) return `${field.label} must be a number.`;
    if (val < field.min) return `${field.label} must be at least ${field.min}.`;
  }
  if (Number(form.silverThreshold) >= Number(form.goldThreshold)) {
    return "Gold Threshold must be greater than Silver Threshold.";
  }
  return null;
}
function RewardConfigEditor() {
  const { data: config, isLoading } = useRewardConfig();
  const update = useAdminUpdateRewardConfig();
  const [form, setForm] = reactExports.useState({
    baseReward: "10",
    bronzeMultiplierBps: "10000",
    silverMultiplierBps: "12000",
    goldMultiplierBps: "15000",
    silverThreshold: "20",
    goldThreshold: "50"
  });
  const [formError, setFormError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (config) {
      setForm({
        baseReward: String(Number(config.baseReward)),
        bronzeMultiplierBps: String(Number(config.bronzeMultiplierBps)),
        silverMultiplierBps: String(Number(config.silverMultiplierBps)),
        goldMultiplierBps: String(Number(config.goldMultiplierBps)),
        silverThreshold: String(Number(config.silverThreshold)),
        goldThreshold: String(Number(config.goldThreshold))
      });
    }
  }, [config]);
  function handleSave() {
    const err = validate(form);
    if (err) {
      setFormError(err);
      return;
    }
    setFormError(null);
    const payload = {
      baseReward: BigInt(Math.round(Number(form.baseReward))),
      bronzeMultiplierBps: BigInt(Math.round(Number(form.bronzeMultiplierBps))),
      silverMultiplierBps: BigInt(Math.round(Number(form.silverMultiplierBps))),
      goldMultiplierBps: BigInt(Math.round(Number(form.goldMultiplierBps))),
      silverThreshold: BigInt(Math.round(Number(form.silverThreshold))),
      goldThreshold: BigInt(Math.round(Number(form.goldThreshold)))
    };
    update.mutate(payload, {
      onSuccess: () => ue.success("Reward configuration saved."),
      onError: () => ue.error("Failed to save reward configuration.")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "admin.cms.reward_rates.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Reward Configuration" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Set base rewards and tier multipliers. Changes apply to future approved contributions." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-6 shadow-subtle", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: Array.from({ length: 6 }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      formError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2",
          "data-ocid": "admin.cms.reward_rates.field_error",
          children: formError
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: FIELDS.map((field) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: `rw-${field.key}`,
              className: "text-xs font-medium",
              children: field.label
            }
          ),
          (field.key === "bronzeMultiplierBps" || field.key === "silverMultiplierBps" || field.key === "goldMultiplierBps") && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-secondary font-mono", children: bpsToLabel(BigInt(Number(form[field.key]) || 0)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: `rw-${field.key}`,
            type: "number",
            min: field.min,
            value: form[field.key],
            onChange: (e) => setForm((f) => ({ ...f, [field.key]: e.target.value })),
            className: "bg-background border-input font-mono",
            "data-ocid": `admin.cms.reward_rates.${field.key}.input`
          }
        ),
        field.hint && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: field.hint })
      ] }, field.key)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 pt-2", children: [
        {
          tier: "Bronze",
          bps: form.bronzeMultiplierBps,
          textColor: "text-orange-400",
          swatchStyle: { background: "oklch(0.55 0.12 40)" },
          borderColor: "border-orange-800/40"
        },
        {
          tier: "Silver",
          bps: form.silverMultiplierBps,
          textColor: "text-slate-300",
          swatchStyle: { background: "oklch(0.72 0.01 260)" },
          borderColor: "border-slate-500/40"
        },
        {
          tier: "Gold",
          bps: form.goldMultiplierBps,
          textColor: "text-secondary",
          swatchStyle: { background: "oklch(0.7 0.15 60)" },
          borderColor: "border-secondary/40"
        }
      ].map(({ tier, bps, textColor, swatchStyle, borderColor }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `bg-muted/20 border ${borderColor} rounded-lg px-3 py-2.5 text-center flex flex-col items-center gap-1.5`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-6 h-6 rounded-full shrink-0 border border-white/10",
                style: swatchStyle,
                "aria-label": `${tier} tier color`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `font-display font-bold text-lg leading-tight ${textColor}`,
                children: bpsToLabel(BigInt(Number(bps) || 0))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: tier })
          ]
        },
        tier
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handleSave,
          disabled: update.isPending,
          className: "gap-2 bg-accent text-accent-foreground hover:opacity-90",
          "data-ocid": "admin.cms.reward_rates.save_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 14 }),
            update.isPending ? "Saving…" : "Save Configuration"
          ]
        }
      ) })
    ] }) })
  ] });
}
function AdminCMSPage() {
  const isAdmin = useIsAdmin();
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-4",
        "data-ocid": "admin.cms.access_denied",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 28, className: "text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "Access Restricted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Admin privileges are required to view this page." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium transition-smooth hover:opacity-90",
              "data-ocid": "admin.cms.back_to_dashboard",
              children: "Back to Dashboard"
            }
          ) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35 },
      className: "p-6 max-w-6xl mx-auto space-y-6",
      "data-ocid": "admin.cms.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Content Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Manage contribution categories, reward rates, and platform messaging." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "categories", "data-ocid": "admin.cms.tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-card border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "categories",
                className: "gap-2",
                "data-ocid": "admin.cms.categories.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { size: 14 }),
                  "Categories"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "reward-rates",
                className: "gap-2",
                "data-ocid": "admin.cms.reward_rates.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 14 }),
                  "Reward Rates"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "messaging",
                className: "gap-2",
                "data-ocid": "admin.cms.messaging.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 14 }),
                  "Platform Messaging"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "categories", className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryEditor, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "reward-rates", className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RewardConfigEditor, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "messaging", className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessagingEditor, {}) })
        ] })
      ]
    }
  );
}
export {
  AdminCMSPage as default
};
