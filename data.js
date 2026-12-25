// All shop content lives here. Change a name, price or text and every page follows.
const CATEGORIES = [
  { id: 'notebooks', name: 'Notebooks', photo: 'notebook-ink', note: 'Ruled, dotted and five year',
    intro: 'Notebooks and diaries that open flat and stay open.',
    items: ['daily-ruled-notebook', 'passport-notebooks', 'one-line-a-day-diary'] },
  { id: 'writing-tools', name: 'Writing Tools', photo: 'gel-pens', note: 'Pens and pencils',
    intro: 'Pens and pencils for class notes, letters and margins.',
    items: ['first-fountain-pen', 'short-clip-pen', 'gel-pens', 'two-tone-pencils'] },
  { id: 'letters-envelopes', name: 'Letters & Envelopes', photo: 'envelopes', note: 'Letter paper and envelopes',
    intro: 'Thin paper to write on, and envelopes to send or keep things in.',
    items: ['onionskin-letter-pad', 'mixed-envelopes', 'ticket-envelopes'] },
  { id: 'planners-tabs', name: 'Planners & Tabs', photo: 'weekly-planner', note: 'Planners, diaries and markers',
    intro: 'Plan the week, then mark the pages you need to find again.',
    items: ['undated-weekly-planner', 'index-tabs', 'one-line-a-day-diary'] },
];

// Newest first. An option with one value is shown as plain text, with more it becomes a menu.
const PRODUCTS = [
  { id: 'onionskin-letter-pad', name: 'Onionskin letter pad', price: 14, photo: 'letter-pad', short: '50 thin sheets', category: 'letters-envelopes',
    text: 'Fifty thin sheets with no lines, so your handwriting is all they see. Hold one up and the light comes through.',
    options: { Paper: ['White'], Size: ['A5', 'A4'] },
    goesWith: ['mixed-envelopes', 'first-fountain-pen', 'ticket-envelopes', 'gel-pens'] },
  { id: 'first-fountain-pen', name: 'First fountain pen', price: 38, photo: 'fountain-pen', short: 'Fine steel nib', category: 'writing-tools',
    text: 'A first fountain pen that is easy to start with. The fine steel nib writes a clean line and does not need much pressure.',
    options: { Color: ['Black'], Ink: ['Black ink', 'Blue ink'] },
    goesWith: ['onionskin-letter-pad', 'mixed-envelopes', 'daily-ruled-notebook', 'one-line-a-day-diary'] },
  { id: 'short-clip-pen', name: 'Short clip pen', price: 16, photo: 'short-pen', short: 'Fits a shirt pocket', category: 'writing-tools',
    text: 'Short enough for a shirt pocket, with a metal clip that keeps it there. Good for notes you take standing up.',
    options: { Color: ['Black'], Ink: ['Black ink', 'Blue ink'] },
    goesWith: ['passport-notebooks', 'ticket-envelopes', 'gel-pens', 'daily-ruled-notebook'] },
  { id: 'passport-notebooks', name: 'Passport notebooks', price: 14, photo: 'passport-notebook', short: 'Set of 2, dot grid', category: 'notebooks',
    text: 'Two small books the size of a passport, one blue and one stone. The dots leave room for maps, lists and ticket stubs.',
    options: { Color: ['Blue and stone'], Paper: ['Dot grid'] },
    goesWith: ['short-clip-pen', 'ticket-envelopes', 'gel-pens', 'daily-ruled-notebook'] },
  { id: 'daily-ruled-notebook', name: 'Daily ruled notebook', price: 18, photo: 'notebook-ink', short: 'A5, 192 pages', category: 'notebooks',
    text: 'Made for one page a day. It opens flat from the first page, and the paper is thick enough that gel ink stays on its own side. A5, 192 numbered pages.',
    options: { Cover: ['Ink'], Paper: ['Ruled, 7 mm', 'Narrow ruled, 6 mm'] },
    goesWith: ['gel-pens', 'index-tabs', 'two-tone-pencils', 'first-fountain-pen'] },
  { id: 'gel-pens', name: 'Gel pens', price: 12, photo: 'gel-pens', short: 'Set of 3, 0.5 mm', category: 'writing-tools',
    text: 'Three gel pens in black, blue and clay. The 0.5 mm tip is fine enough for small notes, and the ink dries quickly.',
    options: { Color: ['Set of 3'], Tip: ['0.5 mm'] },
    goesWith: ['daily-ruled-notebook', 'index-tabs', 'one-line-a-day-diary', 'two-tone-pencils'] },
  { id: 'one-line-a-day-diary', name: 'One line a day diary', price: 24, photo: 'one-line-diary', short: 'Five years in one book', category: 'notebooks',
    text: 'Five years in one book. Each page holds the same day from five different years, so one line is enough.',
    options: { Cover: ['Stone'], Ribbon: ['Clay'] },
    goesWith: ['first-fountain-pen', 'gel-pens', 'index-tabs', 'daily-ruled-notebook'] },
  { id: 'undated-weekly-planner', name: 'Undated weekly planner', price: 22, photo: 'weekly-planner', short: 'Start any Monday', category: 'planners-tabs',
    text: 'One week on every sheet, with no dates printed. Start on any Monday and skip the weeks you do not need.',
    options: { Layout: ['Seven columns'], Paper: ['White'] },
    goesWith: ['index-tabs', 'two-tone-pencils', 'gel-pens', 'daily-ruled-notebook'] },
  { id: 'mixed-envelopes', name: 'Mixed envelopes', price: 9, photo: 'envelopes', short: 'Set of 12', category: 'letters-envelopes',
    text: 'Twelve envelopes in white, blue and stone, four of each color. Made to go with the onionskin letter pad.',
    options: { Color: ['Mixed'], Size: ['For A5 letters', 'For A4 letters'] },
    goesWith: ['onionskin-letter-pad', 'first-fountain-pen', 'ticket-envelopes', 'gel-pens'] },
  { id: 'ticket-envelopes', name: 'Ticket envelopes', price: 10, photo: 'ticket-envelopes', short: 'Set of 3', category: 'letters-envelopes',
    text: 'Three open envelopes for tickets, receipts and small photos. The cut at the top makes it easy to pull one out.',
    options: { Color: ['Mixed'], Size: ['Small', 'Large'] },
    goesWith: ['passport-notebooks', 'short-clip-pen', 'mixed-envelopes', 'one-line-a-day-diary'] },
  { id: 'index-tabs', name: 'Index tabs', price: 6, photo: 'index-tabs', short: 'Five colors, 100 tabs', category: 'planners-tabs',
    text: 'One hundred tabs in five colors. They hold the page you need and lift off without tearing the paper.',
    options: { Color: ['Five colors'], Size: ['Narrow', 'Wide'] },
    goesWith: ['undated-weekly-planner', 'daily-ruled-notebook', 'one-line-a-day-diary', 'two-tone-pencils'] },
  { id: 'two-tone-pencils', name: 'Two tone pencils', price: 8, photo: 'two-tone-pencils', short: 'Set of 3', category: 'writing-tools',
    text: 'Three pencils with red at one end and blue at the other. Mark a question in red, then turn it around for the answer.',
    options: { Color: ['Red and blue'], Lead: ['Soft', 'Medium'] },
    goesWith: ['daily-ruled-notebook', 'index-tabs', 'undated-weekly-planner', 'gel-pens'] },
];

const SLIDES = [
  { title: 'New in, the onionskin letter pad', text: 'Fifty sheets, thin enough to let the light through.', button: 'Shop the letter pad', photo: 'home-new', product: 'onionskin-letter-pad' },
  { title: 'New in, passport notebooks', text: 'Two dot grid books that fit in a coat pocket.', button: 'Shop the notebooks', photo: 'home-passport', product: 'passport-notebooks' },
  { title: 'New in, a first fountain pen', text: 'A fine steel nib that is easy to start with.', button: 'Shop the pen', photo: 'home-fountain', product: 'first-fountain-pen' },
];

const FEATURED = PRODUCTS.slice(0, 8).map(p => p.id);
const DELIVERY = { freeOver: 40, standard: 5, express: 8 };

const INFO = {
  account: { title: 'My account', text: ['Accounts are not part of this student project. You can shop and check out without one.'] },
  delivery: { title: 'Delivery', text: ['Standard delivery takes 3 to 5 days. It costs $5, and it is free when your order is $40 or more.', 'Express delivery arrives the next working day and costs $8.'] },
  returns: { title: 'Returns', text: ['You can send back anything unused within 30 days. This is sample text for a student project.'] },
  contact: { title: 'Contact', text: ['Onionskin is a student project, so there is no shop to write to. Thank you for looking around.'] },
};

// The project page, project.html.
const PROJECT = {
  title: 'About this project',
  intro: 'Onionskin is an online stationery store for people who still write by hand. It is a student project. Product photos were made with AI, and checkout does not take real payments.',
  figma: 'https://www.figma.com/design/awR6NItg2Z8pZ2ugRKEKec/UI-UX-Fundamental',
  mapNotes: [
    'The header on every page opens the categories, search and the cart.',
    'The product page shows four products that go well together, so people can move on without going back.',
    'One line a day diary is one page, listed in both Notebooks and Planners & Tabs.',
    'Help is a group, not a page.',
  ],
  palette: [
    { name: 'Page colors', note: 'These five build every screen.', colors: [
      ['Ink', '#25282D', 'Headings, text, icons and main buttons'], ['Gray', '#6A6E75', 'Small text and names that are not active'],
      ['Line', '#E3E3E0', 'Thin lines between rows and sections'], ['Tile', '#F5F5F3', 'Behind product photos while they load'], ['White', '#FFFFFF', 'Page background and text on Ink']] },
    { name: 'Product colors', note: 'These come from the products and only appear in photos.', colors: [
      ['Blue', '#66798D', 'Envelopes, passport notebook, gel pen'], ['Stone', '#CABAA5', 'Diary cover, passport notebook'], ['Clay', '#B0674D', 'Gel pen, diary ribbon, index tabs']] },
    { name: 'Message color', note: 'Used only when a form needs a fix.', colors: [['Error', '#9A4A36', 'Text under a field and its border']] },
  ],
  // Heights are the Figma frame heights.
  screens: [
    { id: 'home', name: 'Home', desktop: 2801, mobile: 2981, text: 'New products come first, then the categories. On mobile the text moves under the photo.' },
    { id: 'category', name: 'Category', desktop: 1522, mobile: 1614, text: 'Products are grouped by type, so they are easy to find. The grid goes from four products in a row to two.' },
    { id: 'product', name: 'Product', desktop: 1937, mobile: 2117, text: 'On desktop the details and the photo sit side by side. On mobile the photo comes first.' },
    { id: 'cart', name: 'Cart', desktop: 1178, mobile: 1342, text: 'The total stays next to the products on desktop and moves under them on mobile.' },
    { id: 'checkout', name: 'Checkout', desktop: 1388, mobile: 1458, text: 'Everything is on one page. On mobile the order becomes one line at the top, so the form starts sooner.' },
  ],
};
