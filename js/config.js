/**
 * Beyond Marketing — Site Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update contact details, WhatsApp routing, email
 * placeholders, or optional third-party form endpoints without modifying
 * application logic or HTML markup.
 */

window.BEYOND_CONFIG = {
  brand: {
    name: "Beyond Marketing",
    tagline: "Your Growth Partner for South India.",
    established: 2015,
    siteUrl: "https://beyondmarketing.github.io/"
  },

  /**
   * Primary Business Contacts
   * Country code +91 is prepended automatically for WhatsApp links.
   */
  contacts: [
    {
      id: "vinod",
      name: "Vinod K. Khandelwal",
      phoneDisplay: "+91 76248 35664",
      phoneRaw: "7624835664",
      whatsappNumber: "917624835664"
    },
    {
      id: "dhaval",
      name: "Dhaval Patel",
      phoneDisplay: "+91 63571 05710",
      phoneRaw: "6357105710",
      whatsappNumber: "916357105710"
    }
  ],

  /**
   * Official Email
   */
  email: {
    address: "beyondmarketing1999@gmail.com",
    isPlaceholder: false
  },

  /**
   * WhatsApp Inquiry Settings
   */
  whatsapp: {
    defaultRecipientId: "vinod",
    defaultGreeting: "Hello Beyond Marketing team, I would like to discuss a business development / market expansion opportunity in South India."
  },

  /**
   * Optional Third-Party Form Endpoint (e.g., Formspree or Web3Forms)
   * Leave empty ("") on GitHub Pages to use the structured WhatsApp Inquiry flow.
   * Example: "https://formspree.io/f/your-form-id"
   */
  formIntegration: {
    endpoint: "",
    providerName: "Third-Party Form Service (Not Configured)"
  },

  /**
   * Operating Regions across South India
   */
  regions: [
    "Tamil Nadu",
    "Karnataka",
    "Kerala",
    "Telangana",
    "Andhra Pradesh",
    "Goa",
    "Pondicherry"
  ]
};
