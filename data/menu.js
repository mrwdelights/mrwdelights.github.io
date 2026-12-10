/*
  MRW Delights — menu & prices.
  To change a price: edit the number below and save. Nothing else to touch.
  Product names are written exactly as on Marwa's menu: do not translate them.
  price: null  ->  shown as "Price by DM".
*/
window.MRW_MENU = {
  instagram: 'mrw.delights',
  currency: 'DA',
  crispyExtra: 100,

  categories: [
    {
      id: 'sushi',
      title: 'Sushi',
      kicker: 'Maki / California',
      crispy: true,
      photo: 'california',
      groups: [
        { name: 'SUSHI', items: [
          { name: 'Avocat',   options: [['8 Pis', 800]] },
          { name: 'Surimi',   options: [['8 Pis', 1000]] },
          { name: 'Saumon',   options: [['8 Pis', 1300], ['6 Pis', 1200]] },
          { name: 'Poulet',   options: [['8 Pis', 850]] },
          { name: 'Crevette', options: [['8 Pis', 900]] },
          { name: 'Thon',     options: [['8 Pis', 850]] }
        ]},
        { name: 'AVOCAT', items: [
          { name: 'Avocat + Surimi',   options: [['8 Pis', 1100], ['6 Pis', 1000]] },
          { name: 'Avocat + Saumon',   options: [['8 Pis', 1400], ['6 Pis', 1300]] },
          { name: 'Avocat + Poulet',   options: [['8 Pis', 1000], ['6 Pis', 900]] },
          { name: 'Avocat + Crevette', options: [['8 Pis', 1100], ['6 Pis', 1000]] },
          { name: 'Avocat + Thon',     options: [['8 Pis', 1000], ['6 Pis', 900]] }
        ]},
        { name: 'FROMAGE', items: [
          { name: 'Fromage + Avocat',   options: [['8 Pis', 1000], ['6 Pis', 900]] },
          { name: 'Fromage + Surimi',   options: [['8 Pis', 1100], ['6 Pis', 1000]] },
          { name: 'Fromage + Saumon',   options: [['8 Pis', 1400], ['6 Pis', 1300]] },
          { name: 'Fromage + Poulet',   options: [['8 Pis', 1000], ['6 Pis', 900]] },
          { name: 'Fromage + Crevette', options: [['8 Pis', 1200], ['6 Pis', 1100]] },
          { name: 'Fromage + Thon',     options: [['8 Pis', 1000], ['6 Pis', 900]] }
        ]},
        { name: 'MIX', items: [
          { name: 'Avocat + Fromage + Surimi',   options: [['8 Pis', 1400], ['6 Pis', 1250]] },
          { name: 'Fromage + Avocat + Saumon',   options: [['8 Pis', 1500], ['6 Pis', 1400]] },
          { name: 'Avocat + Fromage + Poulet',   options: [['8 Pis', 1100], ['6 Pis', 1000]] },
          { name: 'Avocat + Fromage + Crevette', options: [['8 Pis', 1300], ['6 Pis', 1150]] },
          { name: 'Avocat + Fromage + Thon',     options: [['8 Pis', 1100], ['6 Pis', 1000]] }
        ]}
      ]
    },
    {
      id: 'onigiri',
      title: 'Onigiri',
      kicker: 'Fraîcheur & Tradition',
      photo: null,
      groups: [
        { name: 'ONIGIRI', items: [
          { name: 'Surimi + Avocat + Fromage',   options: [['2P', 800], ['4P', 1000]] },
          { name: 'Crevette + Avocat + Fromage', options: [['2P', 800], ['4P', 1200]] },
          { name: 'Poulet + Avocat + Fromage',   options: [['2P', 700], ['4P', 1100]] },
          { name: 'Thon + Avocat + Fromage',     options: [['2P', 600], ['4P', 1000]] }
        ]}
      ]
    },
    {
      id: 'gyoza',
      title: 'Gyoza',
      kicker: 'Golden & juicy',
      photo: 'gyoza',
      groups: [
        { name: 'GYOZA', items: [
          { name: 'Poulet',   options: [['4P', 700],  ['8P', 1300], ['10P', 1600]] },
          { name: 'Bœuf',     options: [['4P', 850],  ['8P', 1600], ['10P', 1900]] },
          { name: 'Crevette', options: [['4P', 1000], ['8P', 1800], ['10P', 2200]] }
        ]}
      ]
    },
    {
      id: 'tasty',
      title: 'Tasty',
      kicker: 'Crispy chicken & rice',
      photo: 'tasty-bowls',
      groups: [
        { name: 'TASTY', items: [
          { name: 'Tasty Crousty', desc: '300g riz + 125g poulet crispy', options: [['Bowl', 600]] }
        ]}
      ]
    },
    {
      id: 'patisserie',
      title: 'Pâtisserie',
      kicker: 'Pâtisserie Maison, Fait avec Amour',
      photo: 'choco-cup',
      groups: [
        { name: 'PÂTISSERIE', items: [
          { name: 'Pain Cake', options: [['10P', 250], ['20P', 450]] },
          { name: 'Brownie',   options: [['8P mini', 450], ['12P mini', 600], ['1 cake (20x20)', 800]] }
        ]}
      ]
    },
    {
      id: 'special',
      title: 'On request',
      kicker: 'Ask me by DM',
      photo: 'sushi-cake',
      groups: [
        { name: 'ON REQUEST', items: [
          { name: 'Sushi cake',    desc: 'Perfect for birthdays', options: [['', null]] },
          { name: 'Red velvet',    desc: 'Birthday cakes',        options: [['', null]] },
          { name: 'Crunchy cake',  options: [['', null]] },
          { name: 'Pancakes',      options: [['', null]] },
          { name: 'Cinnamon roll', options: [['', null]] }
        ]}
      ]
    }
  ]
};
