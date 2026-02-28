// Firebase CDN SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  doc,
  getDoc,
  addDoc,
  collection,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Firebase config (public keys are fine for client init, but writes should be secured by rules / backend in prod)
const firebaseConfig = {
  apiKey: "AIzaSyD2hlMxDme2VaabHqVu7n9PiDrN0PKrYTg",
  authDomain: "form-creator-3a327.firebaseapp.com",
  projectId: "form-creator-3a327",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Basic HTML escape to avoid XSS in demo
const escapeHTML = (str = "") =>
  str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[m]));

window.renderFormWidget = async function (formId, selector) {
  const container = document.querySelector(selector);
  if (!container) return;

  container.innerHTML = `<p style="font-size:14px;color:#555">Loading form...</p>`;

  try {
    const docRef = doc(db, "forms", formId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      container.innerHTML = "<p>Form not found</p>";
      return;
    }

    const formData = docSnap.data();

    // Build form HTML
    let formHTML = `
      <div style="
        padding:16px;
        border:1px solid #e5e7eb;
        border-radius:8px;
        max-width:420px;
        background:#fff;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      ">
        <h2 style="margin:0 0 4px">${escapeHTML(formData.title)}</h2>
        <p style="margin:0 0 12px;color:#555">${escapeHTML(formData.description || "")}</p>
        <form id="dynamic-form" style="display:flex;flex-direction:column;gap:10px;">
    `;

    formData.fields.forEach((field) => {
      formHTML += `
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:12px;color:#333">${escapeHTML(field.label)}</label>
          <input 
            name="${field.id}" 
            type="${field.type || "text"}"
            placeholder="${escapeHTML(field.placeholder || "")}"
            style="padding:8px;border:1px solid #d1d5db;border-radius:6px;font-size:14px;"
          />
        </div>
      `;
    });

    formHTML += `
          <button
            type="submit"
            style="
              margin-top:8px;
              padding:10px 12px;
              border:none;
              border-radius:6px;
              background:#0f766e;
              color:#fff;
              font-size:14px;
              cursor:pointer;
            "
          >
            Submit
          </button>
        </form>
      </div>
    `;

    container.innerHTML = formHTML;

    // Handle submission
    const formElement = document.getElementById("dynamic-form");

    formElement.addEventListener("submit", async (e) => {
      e.preventDefault();

      const values = {};
      const formDataObj = new FormData(formElement);

      formDataObj.forEach((value, key) => {
        values[key] = value;
      });

      try {
        await addDoc(collection(db, "responses"), {
          formId,
          values,
          createdAt: serverTimestamp(),
        });

        alert("Response submitted!");
        formElement.reset();
      } catch (err) {
        console.error(err);
        alert("Failed to submit response. Please try again.");
      }
    });
  } catch (err) {
    console.error(err);
    container.innerHTML = "<p>Something went wrong while loading the form.</p>";
  }
};