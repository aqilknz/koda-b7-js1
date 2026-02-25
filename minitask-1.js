// Soal 1
const who ={
    am :{
        i: "Ahmad Aqil Khairun Nadzar",
    }
};
console.log(who.am.i);

// Soal 2
const hello ={
    world : "Hello World",
};
console.log(hello.world);

// soal 3
const obj = {
    str: [
        "satu",
        [
            "dua",
            "duaa",
            [
                "tiga",
                "tigaa",
                "tigaaa",
                {
                    koda: [
                        {
                            tech: {
                                academy: "Koding Tech Academy",
                            }
                        }
                    ]
                }
            ]
        ]
    ]
};
console.log(obj.str[1][2][3].koda[0].tech["academy"]);

// soal 4
let my = [
  {
    very: {
        best: [
            "isi",
            {
                sport: {
                    is: "Football",
                }
            }
        ]
    }
  }
];

console.log(my[0].very["best"][1].sport.is);
