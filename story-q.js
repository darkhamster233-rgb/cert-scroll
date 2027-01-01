// Three questions for every cartoon, each answerable from the cartoon alone. Key = exam/section. quiz: o, a. swipe: a true or false. match: p. order: i. fill: right words in [brackets], wrong ones in d.
// The place in the list is part of the saved progress: change words freely, but never reorder or remove.
window.STORYQ={
"1/1.1":[
{"k":"swipe","q":"An SSD beats a hard drive because its disk spins faster.","a":false,"w":"An SSD has nothing that spins. With no moving parts, it doesn’t have to hunt for the right spot."},
{"k":"fill","q":"To move to a new SSD and keep every file and app, [clone] the old drive.","d":["format","defragment","rename"],"w":"Cloning copies everything over, so there’s nothing to reinstall."},
{"k":"quiz","q":"Your cousin wants more memory, but it’s soldered inside the laptop. What has to be replaced?","o":["The battery","The SSD","The system board","The charger"],"a":2,"w":"Soldered memory is part of the board, so the whole board has to go."}],
"1/1.2":[
{"k":"quiz","q":"Your uncle’s USB-C cable charges the laptop, but the monitor stays black. What’s the best first try?","o":["A USB-C cable made for video","A new laptop","A bigger charger","Flipping the plug over"],"a":0,"w":"Some USB-C cables carry only power. A monitor needs one that carries video too."},
{"k":"match","q":"Match each wireless type to how far it reaches.","p":[["NFC","A tap"],["Bluetooth","A room"],["Wi-Fi","A building"]],"w":"Wireless goes by distance: a tap, a room, then a building."},
{"k":"swipe","q":"If two cables both have USB-C plugs, they can do all the same jobs.","a":false,"w":"USB-C is only the shape of the plug. What travels through it depends on the cable."}],
"1/1.3":[
{"k":"match","q":"Who owns the phone, and who picks it?","p":[["BYOD","You own it"],["COPE","Company owns it and picks it"],["CYOD","Company owns it, but you pick it"]],"w":"BYOD is your own phone. With COPE and CYOD the company owns it, and the C in CYOD is for choose."},
{"k":"quiz","q":"Forty nurses get work phones today. What can send email, apps and lock rules to all of them?","o":["Bluetooth","NFC","A USB-C cable","MDM"],"a":3,"w":"MDM (mobile device management) sets up phones from one system. Nobody has to do it by hand."},
{"k":"swipe","q":"A driver leaves a managed work phone in a taxi. IT can erase it without having it in hand.","a":true,"w":"MDM can wipe a lost work phone from a desk. Just report it right away."}],
"1/2.1":[
{"k":"fill","q":"The [IP address] finds the computer. The [port number] finds the right service on it.","d":["screen size","printer name"],"w":"The address gets you to the building. The port gets you to the right door."},
{"k":"quiz","q":"Your aunt wants to use remote desktop to reach the office PC from home. What’s the safe way?","o":["Open port 3389 to the whole internet","Turn the office firewall off","Connect through a VPN first","Use port 443 for everything"],"a":2,"w":"A VPN gives a safe way in, so the remote desktop door isn’t open to the whole internet."},
{"k":"match","q":"Match each service to its door number.","p":[["HTTPS (secure websites)","443"],["SSH","22"],["RDP (remote desktop)","3389"]],"w":"Every service has its own port: HTTPS on 443, SSH on 22 and RDP on 3389."}],
"1/2.2":[
{"k":"swipe","q":"A microwave oven can knock a device off 2.4 GHz Wi-Fi.","a":true,"w":"Microwaves and 2.4 GHz Wi-Fi share the same band, so they talk over each other."},
{"k":"quiz","q":"A tablet near the router drops off 2.4 GHz Wi-Fi whenever someone makes popcorn. What’s the best fix?","o":["Change the Wi-Fi password","Move the tablet to 5 GHz","Buy a new tablet battery","Turn on Bluetooth"],"a":1,"w":"The microwave is noisy on 2.4 GHz. The 5 GHz band gets away from it, and the tablet is close enough."},
{"k":"match","q":"Match each Wi-Fi band to its style.","p":[["2.4 GHz","Reaches far, but crowded"],["5 GHz","Faster, but shorter range than 2.4"],["6 GHz","The newest band"]],"w":"2.4 GHz trades speed for reach, 5 GHz trades reach for speed and 6 GHz is the new one."}],
"1/2.3":[
{"k":"fill","q":"Someone poked at your network last night. To see what they tried, check the [syslog] server.","d":["DNS","DHCP","print"],"w":"Syslog keeps the records. DNS finds names and DHCP gives out addresses."},
{"k":"match","q":"Every server has one job. Match them up.","p":[["DNS","Finds names"],["DHCP","Gives out addresses"],["Syslog","Keeps records"]],"w":"Think of a hotel: DNS is the directory, DHCP is the front desk and syslog writes it all down."},
{"k":"quiz","q":"A clinic buys a smart fridge for the break room. Where should it connect?","o":["To its own separate network","To the patient records network","To the card machine’s network","To the front desk PC’s network"],"a":0,"w":"If someone breaks into the fridge, there’s nothing important next to it to steal."}],
"1/2.4":[
{"k":"order","q":"Meet DORA! Put the steps for getting an address in order.","i":["Discover","Offer","Request","Acknowledge"],"w":"The device looks for help, gets an offer, asks for it and gets a yes."},
{"k":"quiz","q":"A school’s newsletters land in spam. Its DNS doesn’t say which servers may send its mail. What’s missing?","o":["A DHCP offer","An SPF record","A new monitor","A faster router"],"a":1,"w":"SPF is the guest list of servers allowed to send your mail. Without it, you can look like a faker."},
{"k":"fill","q":"You type a website’s name, and [DNS] finds the address that goes with it.","d":["DHCP","SPF","DKIM"],"w":"DNS is the internet’s contact list. It matches names to numbers."}],
"1/2.5":[
{"k":"fill","q":"The [switch] connects things inside the shop. The [router] connects the shop to the internet.","d":["camera","power outlet"],"w":"Switch inside, router outside."},
{"k":"swipe","q":"Before you plug in a PoE camera, check that the switch gives enough watts for it.","a":true,"w":"PoE comes in different power levels. A hungry camera needs a switch that can feed it."},
{"k":"quiz","q":"You’re hanging a camera on a barn. A network cable reaches it, but there’s no outlet. What can power it?","o":["Bluetooth","A second router","DHCP","Power over Ethernet"],"a":3,"w":"PoE sends power down the same network cable that carries the video."}],
"1/2.6":[
{"k":"swipe","q":"DHCP promises every device the same address forever, even without a reservation.","a":false,"w":"DHCP addresses can change. A reservation is what keeps one the same."},
{"k":"fill","q":"Grandma’s PC has the address 169.254.7.9. It never heard back from [DHCP].","d":["DNS","HTTPS","Bluetooth"],"w":"An address that starts with 169.254 is the big clue that DHCP didn’t answer."},
{"k":"quiz","q":"A shop’s label printer keeps vanishing because its address changes. What fixes it for good?","o":["A new roll of labels","Restarting the PCs every morning","A reservation for the printer","A longer power cord"],"a":2,"w":"With a reservation, the printer gets the same address every time, so PCs can always find it."}],
"1/2.7":[
{"k":"match","q":"How does each type of internet travel?","p":[["Fiber","Light through glass"],["Cable","TV lines"],["DSL","Phone lines"],["Satellite","Up to space and back"]],"w":"The best one depends on what can reach the house."},
{"k":"quiz","q":"A cabin has no cable or phone line, but a provider’s tower is in view. What avoids satellite’s long delay?","o":["DSL","Wireless internet from the tower","Cable internet","A bigger satellite dish"],"a":1,"w":"DSL and cable need lines that aren’t there. The tower is close, so the signal skips the trip to space."},
{"k":"swipe","q":"A big storm rolls in, and a farm’s satellite internet drops. The rain could be to blame.","a":true,"w":"Heavy rain can block a satellite signal."}],
"1/2.8":[
{"k":"quiz","q":"Thirty cables, zero labels. You need the one that runs to the lobby jack. What do you grab?","o":["Toner probe","Crimper","Cable stripper","A brand new switch"],"a":0,"w":"Put a sound on the wire at the jack, then wave the probe over the cables until one sings."},
{"k":"order","q":"A cable has a broken plug. Put the repair in order.","i":["Strip the cable","Crimp on a new plug","Test the cable"],"w":"Strip, crimp, test. The test comes last because it proves the finished cable works."},
{"k":"swipe","q":"Your new cable looks perfect, so you can skip the tester.","a":false,"w":"A cable can look perfect and still have two wires crossed. Always test."}],
"1/3.1":[
{"k":"fill","q":"On an [OLED] screen, each tiny dot makes its own light, so there’s no backlight.","d":["LCD","IPS","unplugged"],"w":"An LCD, IPS included, needs a light behind it. An OLED glows by itself."},
{"k":"quiz","q":"Dad’s laptop looks dead, but a flashlight shows a very faint desktop. What most likely failed?","o":["The hard drive","The memory","The backlight","The keyboard"],"a":2,"w":"The picture is there, so the laptop works. The light behind the LCD went out."},
{"k":"swipe","q":"A black laptop screen always means you need a new laptop.","a":false,"w":"It may be only the backlight. Shine a flashlight at the screen before you say goodbye."}],
"1/3.2":[
{"k":"order","q":"Line up the first four wires of the B order (T568B), starting at wire 1.","i":["White/orange","Orange","White/green","Blue"],"w":"T568B starts with white/orange, orange, white/green, blue."},
{"k":"swipe","q":"A regular network cable should have the same wire order on both ends.","a":true,"w":"Same order on both ends, every time. Two swapped wires can keep the light off."},
{"k":"quiz","q":"A ski resort needs one cable run to a lodge 5 km away. Which cable can reach?","o":["Copper","Multimode fiber","A longer USB-C cable","Single-mode fiber"],"a":3,"w":"Copper stops near 100 m and multimode near 2 km. Single-mode can go about 100 km."}],
"1/3.3":[
{"k":"fill","q":"Memory is like your [desk]. The drive is like your [filing cabinet].","d":["front door","coffee mug"],"w":"You work on the desk and store things in the cabinet. A bigger desk holds more open apps."},
{"k":"quiz","q":"Your neighbor bought a DDR4 stick, but the PC has DDR5 slots. What now?","o":["Push harder until it clicks","Swap it for a DDR5 stick","Put it in backward","File down the notch"],"a":1,"w":"DDR4 won’t fit in a DDR5 slot. The notch is there to stop you, so never force it."},
{"k":"order","q":"You’re about to add memory. What’s the safe order?","i":["Unplug the computer","Put on the grounding strap","Touch the memory"],"w":"Power off first, then ground yourself. A shock too small to feel can kill a chip."}],
"1/3.4":[
{"k":"swipe","q":"A worker deletes the wrong folder on a RAID server. RAID will bring it back.","a":false,"w":"RAID deletes it from every drive too. Only a backup can save you."},
{"k":"match","q":"Match each RAID level to what it does.","p":[["RAID 0","Fast, but no safety"],["RAID 1","A mirror"],["RAID 5","Uses parity to rebuild a lost drive"]],"w":"RAID 0 is only speed, RAID 1 copies and RAID 5 uses extra math called parity."},
{"k":"quiz","q":"One drive dies in a law office’s RAID 5 server, but it’s still running. What’s the smart move?","o":["Swap in a new drive soon","Relax until a second drive dies","Cancel the backups","Pull out a good drive to match"],"a":0,"w":"RAID 5 can lose only one drive. Replace the dead one before a second one fails."}],
"1/3.5":[
{"k":"order","q":"You’re putting a cooler back on a processor. What’s the right order?","i":["Wipe off the old paste","Add a pea-sized dot of new paste","Put the cooler back on","Plug in the fan"],"w":"Clean, dot, cooler, fan. The paste goes on before the cooler covers the chip."},
{"k":"fill","q":"[Thermal paste] fills tiny gaps so heat can move from the chip to the cooler.","d":["Super glue","Printer toner","Fan oil"],"w":"Thermal paste isn’t glue. Its job is to help the heat move."},
{"k":"quiz","q":"A friend’s new cooler has fresh paste, but the PC still gets hot. The fan isn’t moving. What’s the likely slip?","o":["The paste dot was round","The old paste was wiped off","The fan was never plugged in","The cooler is too quiet"],"a":2,"w":"A cooler with no fan is just a hat. Check that the fan is plugged in."}],
"1/3.6":[
{"k":"quiz","q":"A gaming PC’s parts need 300 watts in total. By the double rule, which power supply fits best?","o":["150 W","300 W","350 W","600 W"],"a":3,"w":"Aim for about double what the parts use. Twice 300 is 600."},
{"k":"swipe","q":"A power supply is safe to open once it’s unplugged.","a":false,"w":"It can hold a charge even when it’s unplugged. Never open it. Swap the whole thing."},
{"k":"fill","q":"Watts are [volts] times [amps].","d":["bytes","pixels"],"w":"Multiply volts by amps to get watts, then add up what every part needs."}],
"1/3.7":[
{"k":"swipe","q":"A printer speaks only PCL. A PostScript driver is a good match for it.","a":false,"w":"The driver has to speak the printer’s language. The wrong one gives you pages of garbage."},
{"k":"order","q":"A nurse uses secured print for a private form. What happens, in order?","i":["The nurse hits print","The printer holds the job","The nurse types a code at the printer","The form prints"],"w":"The page waits until its owner is standing there, so nobody else reads it."},
{"k":"match","q":"Match each printer helper to its job.","p":[["Secured print","Holds your page until you type a code"],["Badging","Prints your page when you tap your ID"],["Driver","Translates for the printer"]],"w":"Secured print and badging keep pages private. The driver helps the computer and printer talk."}],
"1/3.8":[
{"k":"match","q":"The page tells you. Match the laser printer mark to the part.","p":[["A line in the same spot","Drum"],["Faded print","Toner"],["Smudges that wipe off","Fuser"]],"w":"Read the page first, then buy the part it points to."},
{"k":"order","q":"How does a laser printer make a page?","i":["The drum gets a charge","The laser draws the page on the drum","Toner sticks to the drum","Toner moves to the paper","The fuser melts the toner on"],"w":"Charge, draw, stick, move, melt. The melting is why fresh pages feel warm."},
{"k":"swipe","q":"Your bake sale flyers smear at a touch. On a laser printer, the fuser is a good suspect.","a":true,"w":"The fuser melts toner onto the paper. If it isn’t doing that, the toner wipes right off."}],
"1/4.1":[
{"k":"quiz","q":"A dentist’s old X-ray program won’t run on the new PC’s system. What could keep it alive?","o":["A bigger monitor","A virtual machine with the old system","A second keyboard","A fresh dot of thermal paste"],"a":1,"w":"A virtual machine is a computer inside a computer, so the old program gets the old system it needs."},
{"k":"fill","q":"A Type [1] hypervisor runs right on the hardware. A Type [2] runs on top of Windows.","d":["5","9"],"w":"Type 1 sits on the hardware itself. Type 2 runs on top of a normal system, like on your own PC."},
{"k":"order","q":"You want to test a risky app in a virtual machine. What’s the safe order?","i":["Take a snapshot","Try the app and break things","Roll back to the snapshot"],"w":"The snapshot has to come first, or there’s nothing to roll back to."}],
"1/4.2":[
{"k":"match","q":"Order up! Match each cloud service to its pizza.","p":[["IaaS","You rent the kitchen and cook"],["PaaS","They hand you the dough"],["SaaS","Pizza shows up at your door"]],"w":"IaaS is rented hardware, PaaS is for building and SaaS is ready to use."},
{"k":"quiz","q":"A costume shop’s website grows every October, then shrinks in November. What’s that cloud trick called?","o":["Elasticity","Latency","Parity","Interference"],"a":0,"w":"Elasticity means the cloud stretches when you’re busy and shrinks back after."},
{"k":"swipe","q":"To use SaaS email, you have to buy and run your own server.","a":false,"w":"With SaaS, somebody else runs the server. You just log in and use it."}],
"1/5.1":[
{"k":"swipe","q":"Three beeps at startup mean the same thing on every brand of computer.","a":false,"w":"Every brand uses different beeps, so look up the code for yours."},
{"k":"quiz","q":"After a bumpy car ride, a PC beeps, and its code means memory. What should you try first?","o":["Buy a new motherboard","Reinstall Windows","Replace the monitor","Unplug it and reseat the memory"],"a":3,"w":"A bump can shake a memory stick loose. Pushing it back in is free, so try that first."},
{"k":"match","q":"Match what you notice to what you do.","p":[["Beeps and a black screen","Look up the beep code"],["A burning smell","Pull the plug"],["The clock is always wrong","Change the little battery"]],"w":"Your senses are tools. Each clue points to a different first step."}],
"1/5.2":[
{"k":"quiz","q":"Your sister left a USB stick in the PC overnight. Now it says no boot device. What’s the first thing to try?","o":["Buy a new drive","Add more memory","Pull out the USB stick and restart","Replace the power supply"],"a":2,"w":"The PC may be trying to start from the stick. Pulling it out is quick and free."},
{"k":"fill","q":"When a failing hard drive clicks over and over, it’s called the [click of death].","d":["beep of doom","spin cycle","startup test"],"w":"Parts inside are hitting things they shouldn’t. Save your files right away."},
{"k":"swipe","q":"A drive full of tax files starts clicking. Copy the files off before you do anything else.","a":true,"w":"A clicking drive could quit at any moment. Back up first, then replace it."}],
"1/5.3":[
{"k":"swipe","q":"A game console is plugged into HDMI 2. To see it, the TV should be set to HDMI 2.","a":true,"w":"The input on the TV has to match the port you used. Otherwise you get no signal."},
{"k":"quiz","q":"On movie night, the projector gets very hot and shuts off after 20 minutes. What should you do?","o":["Switch to another input","Clean its filter","Lower the resolution","Buy a longer HDMI cable"],"a":1,"w":"It shuts off because it’s too hot. Cleaning the filter helps it stay cool."},
{"k":"fill","q":"Fuzzy words on the screen? Set it to its [native] resolution.","d":["lowest","oldest","loudest"],"w":"Native is the size the screen was built for, so that’s where it looks sharp."}],
"1/5.4":[
{"k":"match","q":"Match each phone problem to the right move.","p":[["It won’t charge","Look for lint in the port"],["The back is bulging","Stop using it, dispose of it safely"],["It fell in a puddle","Leave it off for at least a day"]],"w":"Lint is an easy fix. A swollen battery is a fire risk, and a wet phone needs time."},
{"k":"swipe","q":"A phone fell in the sink. A hair dryer is the smart way to dry it.","a":false,"w":"No hair dryer! Turn it off and leave it off for at least a day."},
{"k":"quiz","q":"A coworker’s phone is bulging at the back, and it’s at 5%. What should they do?","o":["Turn it off and don’t charge it","Charge it before it dies","Press the back flat","Poke a tiny hole in it"],"a":0,"w":"A bulge means a swollen battery, and that’s a fire risk. Don’t charge, press or poke it."}],
"1/5.5":[
{"k":"order","q":"Ping from the inside out. What do you test first, next and last?","i":["Yourself (127.0.0.1)","The router (your gateway)","The internet (8.8.8.8)"],"w":"Start close and work your way out. Where it stops is your clue."},
{"k":"fill","q":"A slow, delayed call is [latency]. Pieces showing up unevenly is [jitter].","d":["parity","elasticity"],"w":"Latency is the wait. Jitter is uneven timing, and it makes voices choppy."},
{"k":"quiz","q":"One library PC is offline, but the nine beside it work fine. Where do you look first?","o":["The internet provider","The website’s server","The satellite in space","That PC’s own network cable"],"a":3,"w":"The others work, so the internet is fine. The problem is close to that one PC."}],
"1/5.6":[
{"k":"swipe","q":"The Windows test page looks perfect, but your invoice prints as gibberish. Blame the invoice app.","a":true,"w":"A good test page clears the printer and its driver. That leaves the app."},
{"k":"fill","q":"A bad test page from Windows points to the printer or its [driver].","d":["mouse","web browser","report app"],"w":"The test page doesn’t come from your app, so the app isn’t the one to blame."},
{"k":"quiz","q":"Twelve print jobs are stuck behind one bad photo. What gets things moving?","o":["Print the photo again","Add more paper","Clear the line and restart the spooler","Turn up the screen brightness"],"a":2,"w":"One bad job can block all the rest. Clear the line and restart the spooler."}],
"2/1.1":[
{"k":"quiz","q":"Your cousin’s 6 GB movie won’t copy to a FAT32 USB stick with 30 GB free. Why?","o":["The stick is too full","The movie is too long","FAT32 can’t hold a file over 4 GB","USB sticks can’t hold movies"],"a":2,"w":"There’s plenty of room, but FAT32 stops at 4 GB per file. exFAT fixes that."},
{"k":"order","q":"Switch a FAT32 drive to exFAT without losing your files.","i":["Save the files somewhere else","Format the drive as exFAT","Copy the files back"],"w":"Formatting clears the drive, so the files must be safe somewhere else first."},
{"k":"swipe","q":"An exFAT flash drive works on Windows, but not on a Mac.","a":false,"w":"exFAT works on Windows, Mac and Linux. That’s why it’s great for flash drives."}],
"2/1.2":[
{"k":"match","q":"Match each method to what it does.","p":[["Image","Copies one perfect PC to many"],["In-place upgrade","Keeps your apps and files"],["Clean install","Wipes everything and starts over"]],"w":"Many PCs: use an image. One PC: upgrade to keep things, or clean install to start over."},
{"k":"quiz","q":"A school gets 60 identical laptops, and class starts Monday. What’s the smartest plan?","o":["Set up one, then copy its image to the rest","Set up all 60 by hand","Do an in-place upgrade on each one","Set up one and make the kids share"],"a":0,"w":"An image is a copy of one perfect setup. You make it once and use it on every laptop."},
{"k":"fill","q":"Before any upgrade or clean install, [back up] your files.","d":["delete","rename","print"],"w":"Things can go wrong, and a clean install wipes everything. Back up first, even when you’re sure."}],
"2/1.3":[
{"k":"swipe","q":"BitLocker is one of the things you can’t use on Windows Home.","a":true,"w":"Home can’t use BitLocker, join a domain or be remoted into. You need Pro or better."},
{"k":"quiz","q":"Your aunt’s Windows Home laptop can’t join her company’s domain. What’s the best fix?","o":["Buy a whole new laptop","Put it in a workgroup","Turn on BitLocker","Upgrade Windows to Pro"],"a":3,"w":"Home can’t join a domain, but Pro can. You can upgrade the laptop she already has."},
{"k":"fill","q":"A [domain] is one user list for the whole company. In a [workgroup], every PC keeps its own list.","d":["firewall","driver"],"w":"Domain means one shared list. Workgroup means each PC is on its own."}],
"2/1.4":[
{"k":"match","q":"Match the problem to the tool you open first.","p":[["PC is slow right now","Task Manager"],["PC crashed last night","Event Viewer"],["Hardware isn’t working","Device Manager"],["New drive is missing","Disk Management"]],"w":"Each tool has one job. Task Manager shows now, and Event Viewer shows earlier."},
{"k":"quiz","q":"Your uncle’s PC takes ten minutes to get going each morning, then runs fine. What do you try?","o":["Buy a new monitor","Turn off startup apps nobody needs","Format the drive","Turn off the firewall"],"a":1,"w":"Too many apps are rushing the door at once. Task Manager lets you turn off the extra ones."},
{"k":"fill","q":"To find out why a PC crashed hours ago, open [Event Viewer].","d":["Task Manager","Disk Management","Power Options"],"w":"Event Viewer looks back at what happened earlier. Task Manager only shows what’s happening now."}],
"2/1.5":[
{"k":"quiz","q":"Windows’ own files got damaged on your friend’s PC. Which command repairs them?","o":["ping","ipconfig","sfc /scannow","tracert"],"a":2,"w":"sfc /scannow checks Windows and repairs its own files. The other three are for networks."},
{"k":"swipe","q":"If a shared folder vanishes from your PC, its files must be gone from the server too.","a":false,"w":"Your PC may have just lost the path. The net use command connects it again."},
{"k":"fill","q":"[ipconfig] shows your own address, and [tracert] shows the path to a server.","d":["sfc /scannow","ping"],"w":"ipconfig is about you, and tracert is about the trip. Ping only asks, “are you there?”"}],
"2/1.6":[
{"k":"fill","q":"[Sleep] keeps your work in memory. [Hibernate] saves it to the drive.","d":["Restart","Shut down"],"w":"Sleep is quick but uses some power. Hibernate uses none because the work is on the drive."},
{"k":"quiz","q":"You’ll leave your laptop unplugged for days with work still open. What’s the best choice?","o":["Hibernate","Sleep","Dim the screen","Turn the volume down"],"a":0,"w":"Hibernate saves your work to the drive and uses no power. Sleep would slowly drain the battery."},
{"k":"swipe","q":"To keep a laptop awake with its lid closed, you change a setting in Power Options.","a":true,"w":"Power Options decides what closing the lid does. Set it to “Do nothing”."}],
"2/1.7":[
{"k":"quiz","q":"The firewall blocks your sister’s new video call app. What should she do?","o":["Turn the firewall off","Set every network to private","Buy a new laptop","Allow just that app"],"a":3,"w":"Let one app through and keep the wall up. Turning the firewall off leaves everything open."},
{"k":"swipe","q":"Coworkers can’t see your shared folder at the office. Setting the network to public will fix it.","a":false,"w":"Public hides your PC. At the office, private is the one that lets you share."},
{"k":"fill","q":"Office network? Set it to [private]. Airport Wi-Fi? Set it to [public].","d":["offline","unlocked"],"w":"Private lets others see you, which suits work. Public hides you from strangers."}],
"2/1.8":[
{"k":"match","q":"Match the Mac name to its job.","p":[["Time Machine","Backs up the Mac"],["FileVault","Encrypts the drive"],["Keychain","Stores passwords"],["Finder","Works like File Explorer"],["Force Quit","Closes a frozen app"]],"w":"The jobs are the same as on Windows. Only the names are different."},
{"k":"quiz","q":"Your friend’s Mac browser is frozen, but everything else works. What should they press?","o":["The power button, for ten seconds","Command + Option + Escape","Command + C","Every key at once"],"a":1,"w":"Command + Option + Escape closes only the frozen app. The power button would close everything."},
{"k":"swipe","q":"With Force Quit, you can close one frozen app and keep your other apps open.","a":true,"w":"Force Quit stops only the app you pick. It’s the Mac version of End Task."}],
"2/1.9":[
{"k":"order","q":"A Linux server is out of space. Put the fix in order.","i":["Check how full the disk is with df","Find what’s filling it with du","Delete the huge old log with sudo rm"],"w":"First see if it’s full, then find out why. Delete only when you know what you’re deleting."},
{"k":"quiz","q":"Your buddy typed rm on the wrong Linux file. Where is that file now?","o":["In the trash can","In the Downloads folder","Gone, because rm has no trash can","Safe, because rm only renames"],"a":2,"w":"rm removes a file for good. Read the command twice before you press Enter."},
{"k":"fill","q":"Put [sudo] in front when a Linux command needs admin power.","d":["ls","cp","df"],"w":"sudo runs that one command with admin power. ls lists, cp copies and df shows disk space."}],
"2/1.10":[
{"k":"quiz","q":"A game needs a video card with its own memory. Your nephew’s PC shares its memory. What’s likely?","o":["It crawls or won’t open","It runs faster than normal","Only the sound stops working","It becomes a 32-bit game"],"a":0,"w":"Shared memory means integrated graphics. The game needs a dedicated card."},
{"k":"match","q":"Match each one to what’s true about it.","p":[["Dedicated graphics","Has its own memory"],["Integrated graphics","Shares the computer’s memory"],["64-bit Windows","Runs 32-bit and 64-bit apps"],["32-bit Windows","Runs only 32-bit apps"]],"w":"Check both things before you buy an app: the video card, and 32-bit or 64-bit."},
{"k":"swipe","q":"A 32-bit Windows can run a 64-bit app. It’s just slower.","a":false,"w":"It can’t run it at all. Only a 64-bit Windows runs both kinds."}],
"2/1.11":[
{"k":"quiz","q":"A new hire can log in to their PC, but the cloud email doesn’t know them. What’s likely stuck?","o":["The startup apps","The video driver","The lid setting","The identity sync"],"a":3,"w":"Identity sync copies office users to the cloud. If it gets stuck, the cloud never hears about them."},
{"k":"fill","q":"When someone leaves the company, their cloud [license] can move to the next person.","d":["password","fingerprint","birthday"],"w":"Cloud licenses aren’t stuck to one person. You take it back and give it to someone else."},
{"k":"swipe","q":"With identity sync, you still have to create every user twice: once in the office, once in the cloud.","a":false,"w":"You create the user once. The sync copies them to the cloud for you."}],
"2/2.1":[
{"k":"match","q":"Match the kind of proof to an example.","p":[["Something you know","A password"],["Something you have","A phone that gets a code"],["Something you are","A fingerprint"]],"w":"Know it, have it or be it. A safe login mixes two different kinds."},
{"k":"quiz","q":"A stranger carrying six pizzas asks you to hold the office door, and you do. What was that?","o":["Tailgating","Piggybacking","Phishing","Multi-factor login"],"a":1,"w":"You let them in, so it’s piggybacking. Tailgating is sneaking in without your OK."},
{"k":"swipe","q":"A password plus a PIN counts as two different kinds of proof.","a":false,"w":"Both are something you know, so that’s one kind. Add something you have or something you are."}],
"2/2.2":[
{"k":"quiz","q":"The share says Read, but NTFS says Full Control. What can you do over the network?","o":["Everything","Save, but not open","Only read","Nothing at all"],"a":2,"w":"There are two locks, and the stricter one wins. It doesn’t matter which lock is the strict one."},
{"k":"fill","q":"Giving people only the access they need is called [least privilege].","d":["full control","piggybacking","identity sync"],"w":"One key for one door. Nobody needs every key just to save a file."},
{"k":"swipe","q":"A coworker can’t save in one folder. Making them an admin is the best fix.","a":false,"w":"That hands over every key for one door. Fix the permission on that folder for their group."}],
"2/2.3":[
{"k":"order","q":"Put the Wi-Fi locks in order, from weakest to strongest.","i":["WEP","WPA2","WPA3"],"w":"WEP is a screen door, WPA2 is good and WPA3 is best."},
{"k":"quiz","q":"A barista quits. How do you end their Wi-Fi access without bothering anyone else?","o":["Use enterprise mode and turn off their login","Use personal mode with one shared key","Switch everyone to WEP","Ask them nicely to forget the password"],"a":0,"w":"In enterprise mode, each person has their own login. Turn off one, and the rest keep working."},
{"k":"fill","q":"In [personal] mode, everyone shares one key. In [enterprise] mode, each person gets their own.","d":["safe","airplane"],"w":"A shared key is hard to take back. With enterprise, you just turn off one person’s key."}],
"2/2.4":[
{"k":"match","q":"Name the malware by what it does.","p":[["Ransomware","Locks your files and asks for money"],["Keylogger","Records everything you type"],["Cryptominer","Eats your processor"],["Rootkit","Hides itself in the computer"]],"w":"Look at what it does, and you’ll know its name."},
{"k":"quiz","q":"Your cousin installed a “free game” that was secretly malware. What do we call that?","o":["A backup","A rootkit","A keylogger","A Trojan"],"a":3,"w":"A Trojan pretends to be something nice so you’ll let it in."},
{"k":"swipe","q":"A PC still acts strange after malware. Wiping it and restoring a clean backup is the surest cure.","a":true,"w":"Malware can leave copies in many places. A wipe removes them all, and the backup brings your files back."}],
"2/2.5":[
{"k":"match","q":"Match the scam to its clue.","p":[["Phishing","Comes by email"],["Vishing","Comes by phone call"],["Smishing","Comes by text message"],["Whaling","Aimed at the big boss"]],"w":"V is for voice, and SM is for SMS, which means text. A whale is a very big fish."},
{"k":"quiz","q":"“Your bank” texts: pay in ten minutes or lose your account! What’s the best move?","o":["Tap the link and pay fast","Call the bank on a number you already have","Reply and ask if it’s real","Send the text to a friend to pay"],"a":1,"w":"Rushing you is the trick. Check another way, using a number you already trust."},
{"k":"swipe","q":"One odd letter in the sender’s address can mean the email is fake.","a":true,"w":"Scammers use addresses that look almost right, like r and n side by side to look like m."}],
"2/2.6":[
{"k":"order","q":"Put these malware removal steps in order.","i":["Check what’s wrong","Cut the PC off from the network","Turn off System Restore","Scan for the malware","Teach the user"],"w":"Check it, cut it off, clean it, then teach the user. The exam loves this order."},
{"k":"quiz","q":"You just made sure that a library PC has malware. What’s the very next step?","o":["Teach the user","Schedule scans","Pull its network cable","Turn System Restore back on"],"a":2,"w":"Cut it off first, so the malware can’t visit the computer next door."},
{"k":"fill","q":"Turn off [System Restore] so the malware has no saved copy to come back from.","d":["the antivirus","the firewall","the monitor"],"w":"System Restore may have saved the malware too. Turn it back on once the PC is clean."}],
"2/2.7":[
{"k":"quiz","q":"Your aunt needs a new password. Which one is strongest?","o":["rainy tuba hugs 9 pickles","P@ssw0rd","Adm1n!","Qwerty1!"],"a":0,"w":"Long beats clever. A few random words are hard to guess and easy to remember."},
{"k":"swipe","q":"You leave your desk for only one minute. You should still lock the screen.","a":true,"w":"A minute is plenty of time for someone to read your screen. Lock it every time."},
{"k":"fill","q":"Use a different password for every site, and let a [password manager] remember them.","d":["screen lock","web page","coworker"],"w":"Nobody can remember fifty passwords. A password manager does it, so you never reuse one."}],
"2/2.8":[
{"k":"fill","q":"A [remote wipe] erases a lost phone from far away.","d":["cloud backup","screen lock","map search"],"w":"If you can’t get the phone back, you can still erase what’s on it."},
{"k":"quiz","q":"Your dad’s phone fell in a lake. What puts all the photos on his new phone?","o":["A remote wipe","A stronger screen lock","Finding the old one on the map","A cloud backup made earlier"],"a":3,"w":"A backup in the cloud doesn’t care about lakes. Sign in on the new phone, and it all comes back."},
{"k":"swipe","q":"The right time to set up remote wipe is before the phone gets lost.","a":true,"w":"Set up the lock, backup and remote wipe now. Later may be too late."}],
"2/2.9":[
{"k":"match","q":"Match the method to what it does.","p":[["Deleting files","Leaves them readable"],["Wiping the drive","Writes over everything"],["Strong magnet","Ruins hard drives, but not SSDs"],["Shredding","Destroys hard drives and SSDs"]],"w":"Deleted isn’t gone. Wipe a drive to give it away, or destroy it if it’s broken."},
{"k":"quiz","q":"You’re selling your old laptop online. How do you keep the buyer out of your files?","o":["Delete the files","Wipe the whole drive","Do a quick format","Hide the folders"],"a":1,"w":"Wiping writes over everything. After a delete or a quick format, files can still be read."},
{"k":"swipe","q":"A strong magnet is a good way to destroy the data on an SSD.","a":false,"w":"Magnets ruin hard drives but do nothing to SSDs. Shredding works on both."}],
"2/2.10":[
{"k":"order","q":"Set up a new router, in the cartoon’s order.","i":["Change the admin password","Update the firmware","Rename the Wi-Fi and pick WPA3","Turn off UPnP"],"w":"The password comes first, because everyone knows the one it came with."},
{"k":"quiz","q":"Your smart toaster opened a door in your router without asking. What let it do that?","o":["WPA3","The Wi-Fi name","UPnP","A firmware update"],"a":2,"w":"UPnP lets any gadget open doors by itself. Turn it off."},
{"k":"swipe","q":"If a router’s username and password are both “admin”, a stranger could easily get in.","a":true,"w":"Everyone knows that one. Change it before you do anything else."}],
"2/2.11":[
{"k":"quiz","q":"Your neighbor’s PC shows a warning on every website. Yours is fine. What do you check first?","o":["The PC’s date and time","The speakers","The mouse","The weather site’s owner"],"a":0,"w":"Certificates are only good between two dates. With a wrong clock, they all look fake."},
{"k":"fill","q":"The ID card that a website carries is called a [certificate].","d":["password","driver","license"],"w":"The certificate helps prove who the site is. It’s only good between two dates."},
{"k":"swipe","q":"Only one shopping site shows a certificate warning. It’s safe to click past it.","a":false,"w":"If it’s just one site, back away. That site might really be a fake."}],
"2/3.1":[
{"k":"order","q":"Fix a blue screen caused by a bad driver.","i":["Start the PC in Safe Mode","Open Device Manager","Choose Roll Back Driver"],"w":"Safe Mode keeps the bad driver asleep, so you can get in and undo it."},
{"k":"quiz","q":"Your friend’s sound died right after a sound driver update. What do you try first?","o":["Wipe the whole PC","Buy new speakers","Replace the video card","Roll back the sound driver"],"a":3,"w":"Undo the last change first. Don’t burn the house down over one bad light bulb."},
{"k":"fill","q":"[Safe Mode] starts Windows with only the basics.","d":["Sleep","Hibernate","Task Manager"],"w":"With only the basics running, a bad driver can’t crash the PC while you fix it."}],
"2/3.2":[
{"k":"order","q":"A phone app won’t open. Climb the stairs from the gentlest fix to the biggest.","i":["Close the app","Restart the phone","Update the app","Delete it and install it again","Factory reset the phone"],"w":"Small fixes first, big hammer last. Most problems are solved on the low steps."},
{"k":"quiz","q":"A new game won’t install on your niece’s phone. What do you check first?","o":["The ringtone","The free space","The screen brightness","The phone case"],"a":1,"w":"If an app won’t install at all, check the free space, then the Wi-Fi."},
{"k":"swipe","q":"Your music app won’t open. A factory reset is a good first try.","a":false,"w":"That erases the whole phone. Close the app and restart the phone first."}],
"2/3.3":[
{"k":"quiz","q":"Your brother’s phone is hot, full of ads and dead by lunch. What’s the best fix?","o":["Jailbreak the phone","Install a second flashlight app","Remove strange apps, then scan","Give the apps more permissions"],"a":2,"w":"Heat, ads and a dying battery are signs of a bad app. Remove it and run a scan."},
{"k":"swipe","q":"A calculator app that asks to read your messages is suspicious.","a":true,"w":"A calculator doesn’t need your messages. An app that asks for too much is a warning sign."},
{"k":"fill","q":"Installing an app from outside the official store is called [sideloading].","d":["phishing","syncing","hibernating"],"w":"Nobody at the official store checked that app. It could be anything."}],
"2/3.4":[
{"k":"quiz","q":"A website beeps: “9 viruses! Pay now!” What should you do?","o":["Close the browser and run a real scan","Call the number to complain","Pay, just to be safe","Type in your card to see what happens"],"a":0,"w":"Pop-ups that want a call or money are fake. Close it and scan with your real antivirus."},
{"k":"match","q":"Match each one to the truth about it.","p":[["A web page","Can’t see inside your PC"],["Your real antivirus","Can scan your PC"],["A scary pop-up","Wants your call or your money"]],"w":"Trust your own antivirus. A web page is only guessing, to scare you."},
{"k":"swipe","q":"A pop-up says you have five viruses, so the website must have scanned your PC.","a":false,"w":"A web page can’t scan your PC. It says the same thing to everyone."}],
"2/4.1":[
{"k":"match","q":"Match the paper to what it is.","p":[["SLA","A promise, like a 4-hour answer"],["SOP","A recipe with steps to follow"],["Ticket","Notes on the problem and what was tried"]],"w":"An SLA promises, an SOP explains the steps and a ticket tells the story."},
{"k":"quiz","q":"You’re off tomorrow. Which ticket note helps the next tech most?","o":["Printer is being weird again","Fixed it, I think","You’ll see what I mean","Paper jams. New tray: no. New roller: yes."],"a":3,"w":"It says what’s wrong and what was tried. The next tech can start right away."},
{"k":"fill","q":"Stuck on a problem for too long? [Escalate] it to someone who knows more.","d":["Hibernate","Encrypt","Delete"],"w":"Escalating isn’t giving up. It gets the problem to someone who can solve it."}],
"2/4.2":[
{"k":"quiz","q":"It’s lunch rush at a pizza shop, and the router needs an update. What’s the best plan?","o":["Do it now, real quick","Do it late at night, with a way to undo it","Do it at dinner rush instead","Do it now and don’t tell anyone"],"a":1,"w":"Pick a time when few people are affected. Save the old settings in case it breaks."},
{"k":"order","q":"Make a change the safe way.","i":["Write down what changes and who it affects","Plan how to undo it","Get a yes from the change board","Make the change"],"w":"Plan it, get a yes and only then touch it. The way to undo it must be ready before you start."},
{"k":"swipe","q":"Even a quick router update needs a way to go back.","a":true,"w":"Quick changes can break things too. Save the old settings first."}],
"2/4.3":[
{"k":"match","q":"Match the backup to what it copies.","p":[["Full","Everything"],["Incremental","What’s new since the last backup"],["Differential","What’s new since the last full one"]],"w":"Full copies it all. Incremental looks back to the last backup, and differential to the last full one."},
{"k":"quiz","q":"Your friend keeps every backup in the same closet as the PC. What’s missing?","o":["A bigger closet","Fewer copies","One copy somewhere else","A lock on the PC"],"a":2,"w":"One fire or flood could take them all. The 3-2-1 rule keeps one copy offsite."},
{"k":"fill","q":"You can’t trust a backup until you have [tested] it.","d":["renamed","deleted","printed"],"w":"A backup you never tested is just a hope. Restore something and see if it works."}],
"2/4.4":[
{"k":"order","q":"Get ready to put in new memory.","i":["Unplug the computer","Put on the strap","Clip the strap to the metal case","Pick up the memory by its edges"],"w":"Power off first, then get rid of static, and only then touch the part."},
{"k":"quiz","q":"Your pal touched a chip on a rug and says, “I felt no shock, so it’s fine.” What’s true?","o":["Static can kill a chip without you feeling it","No shock means no static","Rugs protect chips from static","Chips are stronger than people"],"a":0,"w":"You feel a shock at about 3,500 volts. A chip can die at 100."},
{"k":"swipe","q":"If static hurts a part, you’ll always see the damage right away.","a":false,"w":"The damage can show up weeks later, and you’d never know why."}],
"2/4.5":[
{"k":"match","q":"Match each one to its job.","p":[["Surge suppressor","Stops power spikes"],["UPS","Keeps things on in an outage"],["Safety data sheet","Tells you how to handle toner"],["Hazardous waste site","Takes dead UPS batteries"]],"w":"Too much power: surge suppressor. Too little power: UPS."},
{"k":"quiz","q":"The power goes out for a minute while your mom is typing. What keeps her PC on?","o":["A surge suppressor","A longer power strip","A safety data sheet","A UPS"],"a":3,"w":"A UPS has a battery that takes over right away. A surge suppressor only stops spikes."},
{"k":"swipe","q":"Before you clean up spilled toner, you should read its safety data sheet.","a":true,"w":"The sheet tells you how to handle toner and cleaners safely."}],
"2/4.6":[
{"k":"quiz","q":"You’re fixing a PC and see what looks like stolen card numbers. What do you do first?","o":["Delete them to protect people","Stop and report it","Copy them to your USB stick","Look around for more"],"a":1,"w":"It’s evidence now, and every click can change it. Hands off, report it and write it down."},
{"k":"fill","q":"The form that shows who touched the evidence, and when, is the [chain of custody].","d":["rollback plan","startup list","license"],"w":"It lists every person and time, so nobody can wonder what happened to the evidence."},
{"k":"swipe","q":"If two files have the same hash, that shows the copy matches the original.","a":true,"w":"A hash is like a fingerprint for files. Same fingerprint, same file."}],
"2/4.7":[
{"k":"order","q":"Calm an angry caller, step by step.","i":["Listen without interrupting","Say the problem back in plain words","Give a real time for the fix"],"w":"You can’t say it back until you’ve listened. Then tell them what happens next."},
{"k":"quiz","q":"“The internet box is broken!” yells a caller. What’s the best reply?","o":["It’s called a router, actually.","What did you do to it?","Can you tell me what you see on the screen?","Your DHCP lease probably expired."],"a":2,"w":"Ask a calm, plain question. No jargon, no blaming and no correcting."},
{"k":"swipe","q":"You promised to call in 20 minutes, but it’s not fixed yet. You should still call.","a":true,"w":"Keep your promise either way. People get angrier when they hear nothing."}],
"2/4.8":[
{"k":"match","q":"Match the file ending to its kind of script.","p":[[".ps1","PowerShell"],[".bat","Batch file"],[".py","Python"],[".sh","Linux"]],"w":"The ending tells you what kind it is: ps for PowerShell, py for Python, sh for a Linux shell."},
{"k":"quiz","q":"You found a script online for all 50 school PCs. What do you do first?","o":["Read it and test it","Run it on all 50","Run it on the principal’s PC","Rename it so it looks official"],"a":0,"w":"One bad line can break every PC in seconds. Read it, test it, then use it."},
{"k":"fill","q":"A script is like a saved [to-do list] for the computer.","d":["photo","password","shopping cart"],"w":"You write the steps down once. The computer does them every time and never gets bored."}],
"2/4.9":[
{"k":"match","q":"Match the tool to when you’d use it.","p":[["RDP","You need to see the screen"],["SSH","You only need to type commands"],["VPN","You want a safe tunnel"]],"w":"RDP is for looking, SSH is for typing and both can go through a VPN."},
{"k":"quiz","q":"Your boss wants to use the office PC from home. What’s the safest way?","o":["Open remote desktop to the whole internet","Turn off the PC’s password","Email the password to everyone","Use remote desktop through a VPN"],"a":3,"w":"Attackers try open remote desktop doors all day. A VPN keeps that door off the street."},
{"k":"swipe","q":"You can take over a user’s mouse without asking, as long as you’re quick.","a":false,"w":"Always ask first. A mouse that moves by itself is scary, and it’s their computer."}],
"2/4.10":[
{"k":"quiz","q":"AI gives your friend a command to “speed up” their PC. It sounds very sure. What’s the best move?","o":["Run it, because it sounds sure","Look up what it does first","Run it twice to be safe","Run it on a friend’s PC instead"],"a":1,"w":"AI always sounds sure, even when it’s wrong. Check it before you trust it."},
{"k":"fill","q":"When AI makes something up, it’s called a [hallucination].","d":["hibernation","escalation","rollback"],"w":"AI can invent an answer and still sound sure. That’s why you check it."},
{"k":"swipe","q":"It’s fine to paste a customer list into a public AI, as long as you say please.","a":false,"w":"A public AI may keep what you type. Never paste private data, even politely."}]};
