import { reactive } from "vue";
import axios from "axios";
import { buildTree } from "@/logic/buildTree.js";

/** The text, loaded once. */
export const text = reactive({ tree: [], loading: false, error: null });

export async function loadText() {
  if (text.tree.length || text.loading) return;
  text.loading = true;
  text.error = null;
  try {
    const response = await axios.get("/load/text");
    text.tree = buildTree(response.data.content);
  } catch (error) {
    text.error = error.message || String(error);
  } finally {
    text.loading = false;
  }
}
