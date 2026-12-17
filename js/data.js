// Stores, categories, products and prices
const STORES={
 amazon:{n:"Amazon.eg",u:"https://www.amazon.eg",d:"Nationwide delivery. Mostly popular boards, tools and kits.",t:"Marketplace"},
 noon:{n:"Noon",u:"https://www.noon.com/egypt-en/",d:"Nationwide delivery from many sellers, cash on delivery on many items.",t:"Marketplace"},
 jumia:{n:"Jumia Egypt",u:"https://www.jumia.com.eg",d:"Nationwide delivery from third-party sellers.",t:"Marketplace"},
 makers:{n:"Makers Electronics",u:"https://makerselectronics.com",d:"Maker store for Arduino, Raspberry Pi, sensors, modules, tools and 3D printing.",t:"Components store",dc:"arduino"},
 ram:{n:"Ram Electronics",u:"https://www.ram-e-shop.com/",d:"Electronic components and modules for students and hobbyists.",t:"Components store",dc:"arduino"},
 most:{n:"Most Electronics",u:"https://mostelectronic.com/",d:"Electronic components, modules, development boards, sensors and tools.",t:"Components store",dc:"arduino"},
 microohm:{n:"Micro Ohm Electronics",u:"https://microohm-eg.com/",d:"Electronic components, measurement equipment, boards and workshop tools.",t:"Components store",dc:"arduino"}
,
 ds_elbadrgroup:{n:"El Badr Group",u:"https://elbadrgroupeg.store/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_futureelectronicsegypt:{n:"Future Electronics Egypt",u:"https://store.fut-electronics.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_maximumhardware:{n:"Maximum Hardware",u:"https://maximumhardware.store/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_compumarts:{n:"Compumarts",u:"https://www.compumarts.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_freeelectronic:{n:"Free-Electronic",u:"https://free-electronic.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_sigmacomputer:{n:"Sigma Computer",u:"https://www.sigma-computer.com/en",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_adelelsammanelectronics:{n:"Adel Elsamman Electronics",u:"https://www.adel-elsamman.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_venomtechnology:{n:"Venom Technology",u:"https://venomtecheg.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_elmotahedagroup:{n:"El Motaheda Group",u:"https://elmotaheda-group.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_electrohub:{n:"ElectroHub",u:"https://electrohub-eg.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_elmasryatechnology:{n:"Elmasrya Technology",u:"https://elmasryatech.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_aksonstore:{n:"Akson Store",u:"https://aksonelectronics.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_elyamamastore:{n:"Elyamama Store",u:"https://elyamamastore.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_amelectronics:{n:"AM Electronics",u:"https://am-electronics.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_alfrensia:{n:"Alfrensia",u:"https://alfrensia.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_fluxelectronix:{n:"Flux Electronix",u:"https://fluxelectronix.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_kimostore:{n:"Kimo Store",u:"https://kimostore.net/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_ekostra:{n:"Ekostra",u:"https://ekostra.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_compudatacenter:{n:"Compu Data Center",u:"https://www.compudatacenter.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_egycomputers:{n:"Egy Computers",u:"https://egycomputers.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_techzoneegypt:{n:"Tech Zone Egypt",u:"https://techzoneegypt.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_arenahardware:{n:"Arena Hardware",u:"https://arenahw.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_protronixegypt:{n:"Pro Tronix Egypt",u:"https://protronix-eg.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_btech:{n:"B.TECH",u:"https://btech.com/en/c/laptop-pc/pc-components/graphics-cards",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_nabda:{n:"nabda",u:"https://nabda-eg.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_2b:{n:"2B",u:"https://2b.com.eg/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"gpu"},
 ds_mokwn:{n:"Mokwn",u:"https://mokwn.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_electrolik:{n:"Electrolik",u:"https://electrolik-eg.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"},
 ds_techhub:{n:"Tech Hub",u:"https://tech-hubeg.com/",d:"Listed in the Egypt hardware shops dataset. Visit the retailer website to check current products, prices and availability.",t:"Dataset retailer",dc:"arduino"}};
const G=[
["Components & hardware","","#e8562a","Resistors, capacitors, ICs, connectors, switches, relays, cables and cooling.",[
["Electronic Components (Through-hole)","","Capacitors · Resistors · LEDs · Transistors · Diodes","Resistor Kit 600pcs 1/4W|120;Ceramic Capacitor Kit 500pcs|140;LED Kit 5mm 200pcs|90;Transistor Kit BC547 and 2N2222|110;1N4007 Diode x100|40"],
["Electronic Components (SMD)","","SMD Resistor · SMD ICs · SMD Diodes","SMD Resistor Kit 0805 1700pcs|260;SMD Capacitor Kit 0603|280;SMD LED Kit 0805|150;SMD Diode Assortment|130"],
["Integrated Circuits (Through-hole)","","74 Series · Special Purpose ICs · Op Amp","LM358 Dual Op-Amp x10|60;NE555 Timer x10|50;74HC595 Shift Register x5|45;L7805 Regulator x10|60;ULN2003 Driver IC x5|40"],
["Connectors & Terminals","","Terminal Block · Audio & Video · Other Connectors","Screw Terminal Block 2P x20|70;Pin Header Strip 40P x20|45;DC Barrel Jack 5.5x2.1 x10|55;JST-XH Connector Set|120;USB Type-C Breakout|35"],
["Cooling Solutions","","Cooling Fan · Heat Sink · Thermal Paste","Heat Sink Kit for Raspberry Pi|90;12V 40mm Cooling Fan|85;Thermal Paste 4g|70;Aluminum Heat Sink TO-220 x10|50"],
["Wires & Cables & Heat Shrink","","Cable Accessories · USB Cable · Wires","Heat Shrink Tubing Kit 530pcs|110;Silicone Wire 22AWG 6 Colors|180;USB-A to Micro-USB Cable|45;Dupont Jumper Wires 40pcs|45"],
["Switches","","Panel Mount · Limit Switch · ON/OFF","Tactile Push Button x100|60;Toggle Switch SPDT x10|55;Rocker Switch 15A|20;Limit Switch with Roller|25;Rotary Encoder EC11|35"],
["Relay","","Power Relay · FANHAR Relay · Electromagnetic","SRD-05VDC Relay x5|60;5V 1-Channel Relay Module|55;Solid State Relay 25A|180;Automotive Relay 12V 30A|85"],
["Classic Control Components","","Potentiometers · Timers · Controllers","Potentiometer 10K x10|60;Trimmer Pot Kit|90;Thermostat Controller W1209|110;Timer Relay Module|130"],
["Breadboards & PCB Boards","","PCB Boards · Breadboard","830-Point Breadboard|60;400-Point Mini Breadboard|35;Prototype PCB 5x7cm x10|70;Copper Clad Board 10x15cm|60"],
["Magnets","","Neodymium · Disc","Neodymium Magnet 10x2mm x20|80;Neodymium Disc 20x3mm x5|90"]]],
["Boards, modules & sensors","","#1f8fd1","Arduino and development boards, modules, sensors, wireless, displays and kits.",[
["Modules","","Charging · Power Conversion · LED & Display","L298N Motor Driver|100;4-Channel Relay Module 5V|105;TP4056 Charger Module|28;PCA9685 16-Channel Servo Driver|180;MAX7219 Dot Matrix Module|110"],
["Sensors","","Light · Motion · Distance · Gas · Color","DHT22 Temperature and Humidity|130;HC-SR04 Ultrasonic Sensor|50;MPU-6050 IMU|85;HC-SR501 PIR Motion|45;BMP280 Pressure Sensor|90;TCS3200 Color Sensor|150;MQ-2 Gas Sensor|75;FC-51 IR Obstacle Sensor|30"],
["Arduino & Development Boards","","Development Boards · Raspberry Pi · Arduino","Arduino Uno R3|350;Arduino Nano V3|230;Arduino Mega 2560|820;ESP32 DevKit V1|280;NodeMCU ESP8266|185;Raspberry Pi 4 Model B 4GB|4800;Raspberry Pi Zero 2 W|1700;Raspberry Pi Pico|240;STM32 Blue Pill|220"],
["IoT, Wireless & Communication Modules","","Bluetooth · LoRa · GSM · GPS · RF","HC-05 Bluetooth Module|150;NRF24L01+ Wireless|70;SX1278 LoRa 433MHz|420;ESP-01 Wi-Fi Module|90;SIM800L GSM Module|260;433MHz RF Pair|50;NEO-6M GPS Module|230"],
["Displays","","7-Segment · LCD · OLED · TFT","0.96 in OLED I2C|120;16x2 LCD with I2C|110;20x4 LCD with I2C|190;4-Digit 7-Segment Display|35;2.4 in TFT Touch Shield|420"],
["Kits “Packages”","","Starter kits · Learning kits","Arduino Starter Kit|1400;ESP32 Learning Kit|1100;Raspberry Pi 4 Starter Kit|6200;37-in-1 Sensor Kit|650;2WD Smart Car Robot Kit|750"]]],
["Power & energy","","#f4b400","Batteries, chargers, power supplies, solar and EV charging.",[
["Batteries & Chargers & Holders","","Batteries · Chargers · Holders & connectors","18650 Li-ion Battery 3.7V|100;18650 Holder 2-Slot|20;LiPo 3.7V 1000mAh|140;AA NiMH Rechargeable x4|220;TP5100 Battery Charger|50"],
["Power Supply & Converters","","Buck · Boost · Adapters · Bench supplies","LM2596 Buck Converter|45;XL6009 Boost Converter|60;12V 5A Power Adapter|230;Bench Power Supply 30V 5A|2300;USB Boost Module 5V to 12V|90"],
["Solar","","Panels · Charge controllers","6V 1W Solar Panel|70;12V 10W Solar Panel|450;Solar Charge Controller 10A|280"],
["Electric Vehicle Charger Components","","Connectors · Control boards","Type 1 EV Connector|1800;Type 2 EV Charging Plug|2400;EVSE Control Board|900"]]],
["Motion, robotics & fabrication","","#3aa55d","Motors and drivers, robots, CNC and 3D-printer parts, ROV and pneumatics.",[
["Motors & Drivers & Wheels","","DC Motors · Motor Drivers · Servo Motors","SG90 Micro Servo|60;MG996R Servo|220;TT DC Gear Motor with Wheel|65;NEMA 17 Stepper Motor|480;A4988 Stepper Driver|60;BTS7960 Motor Driver 43A|230"],
["Robotics","","Chassis · Arms · Line followers","2WD Smart Car Chassis|220;4WD Robot Chassis|520;4-DOF Robot Arm Kit|1300;Line Follower Sensor Array|180"],
["CNC & 3D Printer & Mechanical Parts","","Filament · Stepper & CNC Drivers · Printer Parts","PLA Filament 1kg|650;Creality Ender-3 V3 SE|11500;GT2 Belt 5m with Pulley|120;Hotend Nozzle 0.4mm x10|90;TMC2209 Stepper Driver|250;T8 Lead Screw 400mm|180"],
["ROV","","Thrusters · Waterproofing","Underwater Thruster 12V|1700;Waterproof Cable Gland PG9 x10|60;Waterproof Camera 720p|650"],
["Hydraulics & Pneumatics","","Pumps · Valves · Fittings","Mini Air Pump 5V|60;Solenoid Valve 12V 1/2 in|110;Pneumatic Fitting Set|150"],
["Aluminum Profile & Shaft","","Profiles · Shafts · Supports","V-Slot Aluminum Profile 2020 500mm|180;Steel Shaft 8mm 400mm|90;SHF8 Shaft Support x4|110"]]],
["Tools & equipment","","#8e5bd1","Test and measurement, hand tools, photography, security and workshop supplies.",[
["Tools & Measurements","","UNI-T · Hand & Repair Tools · Soldering Tools","Digital Multimeter DT830B|480;60W Soldering Station|900;Solder Wire 0.8mm 100g|110;Desoldering Pump|60;Wire Stripper|120;DSO138 Oscilloscope Kit|1300;8-Channel USB Logic Analyzer|240;Precision Screwdriver Set 24pc|140;Hot Air Rework Station|1500"],
["Photography Gear","","Lighting · Accessories · Camera Battery","Mini Tripod|130;LED Ring Light 10 in|380;Camera Battery Charger|220;Smartphone Gimbal|1700"],
["Tape","","Kapton · Electrical · Foam","Kapton Tape 10mm|45;Electrical Tape x5|40;Double-Sided Foam Tape|35"],
["Security Camera","","Wi-Fi cameras · Camera modules","Mini Wi-Fi Camera 1080p|650;ESP32-CAM Module|330"],
["Sterilization Equipment","","UV-C · Thermometers","UV-C Sterilizer Box|900;Infrared Thermometer|450"]]],
["Accessories & more","","#d1457f","Mobile and computer accessories, speakers and automotive parts.",[
["Mobile & Computer Accessories","","Computer Accessories · Mobile Accessories","USB Hub 4-Port|180;Type-C Fast Charger 20W|250;OTG Adapter|30;USB Card Reader|60"],
["Speakers","","Speakers · Amplifiers · Buzzers","3W 4 Ohm Speaker|35;PAM8403 Amplifier Module|35;Bluetooth Audio Receiver Module|90;Active Buzzer x10|40"],
["Automotive Electronic Parts","","OBD · Meters · Relays","ELM327 OBD2 Bluetooth|260;12V Car Voltmeter|55;Automotive Relay Socket Kit|120"]]]
];
/* Prices copied by hand from store pages (Makers Electronics, checked 16 Dec 2026).
   They do not update by themselves. Format: "exact product name":[["store",price,"in"|"low"|"out","product link"]] */
const M_="https://makerselectronics.com/";
const REAL={
 "Arduino Uno R3":[["makers",340,"in",M_+"product/arduino-uno-rev3/"]],
 "Arduino Mega 2560":[["makers",1250,"in",M_+"product/arduino-mega-2560-rev3-atmega2560-16/"]],
 "ESP32 DevKit V1":[["makers",325,"in",M_+"product/esp32-development-board-wifi-and-bluetooth-30-pin-with-cp2102-type-c-usb/"]],
 "HC-SR04 Ultrasonic Sensor":[["makers",40,"in",M_+"product/hc-sr04-ultrasonic-sensor-detector/"]],
 "SG90 Micro Servo":[["makers",75,"in",M_+"product/sg90-micro-servo-180-degree/"]],
 "DHT22 Temperature and Humidity":[["makers",150,"in",M_+"product/dht22-digital-temperature-and-humidi/"]],
 "MQ-2 Gas Sensor":[["makers",65,"in",M_+"product/mq-2-smoke-sensor-module/"]],
 "BMP280 Pressure Sensor":[["makers",60,"unk",M_+"product/bmp280-barometric-pressure-and-altitude-sensor-i2c-spi-module-5v/"]],
 "HC-SR501 PIR Motion":[["makers",50,"unk",M_+"product/sr501-pir-sensor/"]],
 "L298N Motor Driver":[["makers",75,"unk",M_+"product/l298-motor-driver-module/"]],
 "TP4056 Charger Module":[["makers",15,"unk",M_+"product/micro-usb-lithium-battery-charging-module-tp4056-with-battery-protection/"]],
 "HC-05 Bluetooth Module":[["makers",195,"unk",M_+"product/bluetooth-module-hc-05/"]],
 "5V 1-Channel Relay Module":[["makers",30,"unk",M_+"product/relay-module-1-channel-5v-active-hi/"]],
 "Raspberry Pi Pico":[["makers",450,"unk",M_+"product/raspberry-pi-pico/"]],
 "NodeMCU ESP8266":[["makers",185,"unk",M_+"product/esp8266-nodemcu-wif-development-kit-with-ch340/"]]
};
const SEARCH={amazon:"https://www.amazon.eg/s?k=",noon:"https://www.noon.com/egypt-en/search/?q=",jumia:"https://www.jumia.com.eg/catalog/?q=",makers:M_+"?post_type=product&s=",ram:"https://www.ram-e-shop.com/shop?search=",most:"https://mostelectronic.com/?s=",microohm:"https://microohm-eg.com/?s="};
const P=[];
G.forEach(g=>g[4].forEach(c=>c[3].split(";").forEach(it=>{const n=it.split("|")[0];P.push({id:"p"+P.length,n,c:c[0],g:g[0],o:REAL[n]||[]})})));
const hs=s=>{let x=2166136261;for(const c of s){x^=c.charCodeAt(0);x=Math.imul(x,16777619)}return(x>>>0)/4294967295};
