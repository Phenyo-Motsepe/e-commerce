const INTEL_OPTIONS = [
  {label: 'Core i3', price: 2114.23}, 
  {label: 'Core i5', price: 3699.90}, 
  {label: 'Core i7', price: 5990.90}, 
  {label: 'Core i9', price: 9161.66}, 
  {label: 'Core Ultra', price: 8104.55}, 
];

const RYZEN_OPTIONS = [
  {label: 'Ryzen 5', price: 3347.53}, 
  {label: 'Ryzen 6', price: 4228.46}, 
  {label: 'Ryzen 7', price: 5673.95}, 
  {label: 'Ryzen 9', price: 8633.10}, 
  {label: 'Ryzen AI', price: 6871.25}, 
];

const RAM_SIZE_OPTIONS = [
  {label: '8GB', price: 616.65},
  {label: '16GB', price: 1145.21}, 
  {label: '32GB', price: 2026.14}, 
  {label: '64GB', price: 3699.90}, 
  {label: '128GB', price: 6871.25}, 
];

const CATALOG = {
  Hardware: {
    Motherboard: {
      step2Label: '2. Select Form Factor',
      step2Options: [
        {label: ATX, price: 3171.99},
        {label: Micro-ATX, price: 2466},
        {label: Mini-ITX, price: 3699.90}, 
      ],
    },
    CPU: {
        step2Label: '2. Select Processor Line', Step2Branches: { 
          Intel: { price: 0, step3Label: '3. Select Intel Processor (Max 5)', step3Options: INTEL_OPTIONS },
          Ryzen: { price: 0, step3Label: '3. Select Ryzen Processor (Max 5)', step3Options: RYZEN_OPTIONS },
        },    
    },
    RAM: {
       step2Label: '2. Select Memory Type', Step2Branches: {
        DDR4: { price: 0, step3Label: '3. Select RAM Size (Max 5)', step3Options: RAM_SIZE_OPTIONS },
        DDR5: { price: 25, step3Label: '3. Select RAM Size (Max 5)', step3Options: RAM_SIZE_OPTIONS },
       },
    },
    'Hard Drive': {
      step2Label: '2. Select Hard-drive Type', Step2Options: [
        {label: 'NVMe M.2 1TB', price: 85},
        {label: 'NVMe M.2 2TB', price: 145},
        {label: 'SATA SSD 1TB', price: 65},
        {label: 'SATA HDD 2TB', price: 55},
      ],
    },
    GPU: {
      step2Label: '2. Select Graphics Tier', Step2Options: [
        {label: 'Entry GPU', price: 250},
        {label: 'Mid-Range GPU', price: 450},
        {label: 'High-End GPU', price: 790},
      ],
    },
    'Power Supply': {
      step2Label: '2. Select Wattage', Step2Options: [
        {label: '550W', price: 70},
        {label: '750W', price: 105},
        {label: '850W', price: 135},
        {label: '1000W', price: 175},
      ],
    },
  },
  
  Software: {
    'Operating System': {
      step2Label: '2. Select OS Option',
      step2Options: [
        { label: 'Windows Home', price: 139 },
        { label: 'Windows Pro', price: 199 },
        { label: 'Linux Workstation', price: 0 },
      ],
    },
    'Office Suite': {
      step2Label: '2. Select Plan',
      step2Options: [
        { label: 'Personal Annual', price: 69 },
        { label: 'Home & Business', price: 149 },
        { label: 'Open Suite', price: 0 },
      ],
    },
    Antivirus: {
      step2Label: '2. Select Device Coverage',
      step2Options: [
        { label: '1 Device', price: 35 },
        { label: '5 Devices', price: 60 },
        { label: '10 Devices', price: 85 },
      ],
    },
    'Video Editing Software': {
      step2Label: '2. Select License',
      step2Options: [
        { label: 'Creator Standard', price: 120 },
        { label: 'Pro Studio', price: 295 },
      ],
    },
    'Game Development Software': {
      step2Label: '2. Select Tier',
      step2Options: [
        { label: 'Indie License', price: 99 },
        { label: 'Studio License', price: 350 },
      ],
    },
  },
  Peripherals: {
    Keyboard: {
      step2Label: '2. Select Size',
      step2Options: [
        { label: 'Full-Size', price: 95 },
        { label: 'TKL', price: 85 },
        { label: '65% Compact', price: 80 },
      ],
    },
    Mouse: {
      step2Label: '2. Select Style',
      step2Options: [
        { label: 'Wireless Gaming', price: 75 },
        { label: 'Ergonomic', price: 65 },
        { label: 'Wired Precision', price: 45 },
      ],
    },
    Monitor: {
      step2Label: '2. Select Resolution',
      step2Options: [
        { label: '1080p IPS', price: 160 },
        { label: '1440p 165Hz', price: 290 },
        { label: '4K UHD', price: 480 },
      ],
    },
    Headphones: {
      step2Label: '2. Select Type',
      step2Options: [
        { label: 'Closed-Back', price: 110 },
        { label: 'Open-Back', price: 140 },
        { label: 'Wireless ANC', price: 180 },
      ],
    },
    Speakers: {
      step2Label: '2. Select Setup',
      step2Options: [
        { label: '2.0 Stereo', price: 90 },
        { label: '2.1 Subwoofer', price: 145 },
      ],
    },
    Webcam: {
      step2Label: '2. Select Quality',
      step2Options: [
        { label: '1080p HD', price: 65 },
        { label: '4K Pro', price: 150 },
      ],
    },
    Microphone: {
      step2Label: '2. Select Connection',
      step2Options: [
        { label: 'USB Condenser', price: 95 },
        { label: 'XLR Dynamic', price: 130 },
      ],
    },
  }, 

};
