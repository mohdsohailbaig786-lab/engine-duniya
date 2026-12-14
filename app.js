/* ENGINE DUNIYA — no dependencies. Data, drawings, controls and learning tools.
   Teaching models intentionally simplify valve timing and thermodynamics. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={
  get(k,d){
    try{
      return JSON.parse(localStorage.getItem('ed-'+k))??d
    }
    catch(e){
      return d
    }
  },set(k,v){
    try{
      localStorage.setItem('ed-'+k,JSON.stringify(v))
    }
    catch(e){
    }
  }
};
const descriptions={
  piston:'A sliding seal. Gas pressure pushes on its area, making a force. Rings reduce leakage between the piston and cylinder.',
  rod:'A connecting rod links the piston pin to the crank pin. It transmits force while changing its angle.',
  crank:'An offset shaft turns the piston force into torque. The flywheel stores rotational energy and helps carry the return strokes.',
  intake:'This valve lets fresh charge in. In a four-stroke engine a cam, driven at half crankshaft speed, pushes it open. A spring closes it.',
  exhaust:'This valve releases burnt gases. A cam pushes it open and a spring closes it. Real valve timing includes overlap.',
  spark:'The spark plug starts combustion in a petrol engine. It does not push the piston directly: expanding high-pressure gas does.',
  injector:'The injector sprays fuel into hot compressed air. Diesel fuel self-ignites; there is no spark plug in normal diesel operation.',
  ports:'The piston uncovers the exhaust and transfer ports. In this simplified two-stroke, fresh charge enters from the crankcase and helps sweep exhaust out.',
  rotor:'The three-sided rotor forms moving chambers. Its faces create intake, compression, combustion and exhaust spaces as it orbits.',
  shaft:'The eccentric output shaft turns three times for one rotor turn. Seals at the rotor tips separate the chambers.',
  fan:'The front fan accelerates a large bypass airflow. In a high-bypass turbofan, this bypass flow provides much of the thrust.',
  compressor:'Rotating blades raise air pressure before fuel is burned. The turbine powers the compressor through a shaft.',
  burner:'Fuel burns continuously in compressed air. This adds heat; unlike a piston engine it is not a sequence of separate cylinder explosions.',
  turbine:'Hot gas expands through turbine blades. The turbine extracts work to turn the compressor and fan.',
  nozzle:'Remaining gas accelerates through the nozzle. Changing the momentum of the air produces thrust.',
  boiler:'Heat boils water outside the working cylinder. Steam carries energy to the engine: this is external combustion.',
  valve:'A timed valve admits steam and then connects the cylinder to exhaust. This drawing shows a single-acting teaching engine.',
  stator:'Stationary coils create a rotating magnetic field when supplied with controlled currents.',
  magnet:'The rotor follows the rotating magnetic field. Magnetic forces produce torque without burning fuel.',
  power:'A controller switches electrical currents in sequence. Electrical energy becomes mechanical work, with some losses as heat.'
};
// ENGINE CATALOG: stages, energy paths, and beginner explanations.
const engines={
  petrol:{
    name:'Four-stroke petrol',tag:'A spark starts the push',family:'piston',period:720,energy:'Fuel → heat → shaft work',parts:['piston','rod','crank','intake','exhaust','spark'],stages:['Intake','Compression','Power','Exhaust'],why:['Piston down; intake valve open. A fuel-air mixture enters.','Piston up; both valves closed. Work is put into compressing the mixture.','A spark ignites the charge near top dead centre. Expanding gas pushes the piston down.','Piston up; exhaust valve open. Burnt gases leave.'],lesson:'Four strokes take two crankshaft revolutions. Only the power stroke adds combustion work; stored rotational energy helps carry the other strokes. Throttle changes the air supply and available torque in a real petrol engine. Here the control directly sets speed so you can explore.',use:'Cars, motorcycles, portable generators',trade:'Light and responsive, but heat and pumping losses limit efficiency.'
  },
  two:{
    name:'Two-stroke petrol',tag:'One power event per revolution',family:'piston',period:360,energy:'Fuel → heat → shaft work',parts:['piston','rod','crank','ports','spark'],stages:['Power / down','Transfer & exhaust','Compression / up','Ignition'],why:['Burning gases expand and drive the piston down. Charge below the piston is compressed.','Near bottom dead centre, ports open. Fresh charge enters and helps push exhaust out: scavenging.','The rising piston closes the ports and compresses the cylinder charge. Fresh mixture is drawn into the crankcase.','Near top dead centre the plug ignites the compressed mixture. The next downstroke begins.'],lesson:'Several processes overlap. The piston controls ports instead of separate cam-operated valves in this crankcase-scavenged example. A power event can happen every crank revolution. Fresh mixture can escape with exhaust, causing losses. Many small two-strokes need oil mixed with fuel or separately injected.',use:'Small tools, some motorcycles and model engines',trade:'Compact with frequent power strokes; scavenging and lubrication can cause emissions and wear.'
  },
  diesel:{
    name:'Four-stroke diesel',tag:'Compression makes the heat',family:'piston',period:720,energy:'Fuel → heat → shaft work',parts:['piston','rod','crank','intake','exhaust','injector'],stages:['Air intake','Compression','Injection & power','Exhaust'],why:['The piston draws in air, not a premixed fuel-air charge.','Both valves close. Strong compression raises the air temperature.','Fuel is injected into the hot air and self-ignites. Expanding gas pushes the piston down.','The exhaust valve opens and the rising piston pushes burnt gas out.'],lesson:'Diesel engines use compression ignition. A high compression ratio heats the air enough to ignite injected fuel. Fuel delivery mainly controls the load. Real combustion is not instantaneous; the ideal Diesel cycle approximates part of heat addition at constant pressure.',use:'Trucks, ships, construction equipment and generators',trade:'Often efficient with strong low-speed torque; heavier construction and emission control are important.'
  },
  rotary:{
    name:'Wankel rotary',tag:'A moving chamber, no pistons',family:'rotary',period:1080,energy:'Fuel → heat → shaft work',parts:['rotor','shaft','spark','ports'],stages:['Intake chamber','Compression chamber','Combustion chamber','Exhaust chamber'],why:['A chamber grows as the rotor orbits and draws in charge.','A chamber shrinks, compressing the mixture toward the plug.','Ignition raises pressure and pushes the rotor face, producing shaft torque.','A shrinking chamber opens to the exhaust port and pushes gas out.'],lesson:'A triangular rotor orbits in a curved housing. Different faces perform different processes at the same time. The indicated stage follows one face conceptually; the other chambers keep working. The output shaft turns three times per rotor turn. Apex seals separate chambers.',use:'Specialist sports cars and range-extender applications',trade:'Smooth and compact; sealing, heat loss and fuel consumption are challenges.'
  },
  jet:{
    name:'Jet / turbofan',tag:'Continuous flow, continuous thrust',family:'jet',period:360,energy:'Fuel → hot flow → thrust',parts:['fan','compressor','burner','turbine','nozzle'],stages:['Fan & inlet','Compression','Combustion','Turbine & nozzle'],why:['The fan moves air. Some bypasses the core and produces thrust.','Core air passes through compressors that increase its pressure.','Fuel burns continuously in compressed air, adding thermal energy.','Turbines extract shaft work. The nozzle accelerates flow; momentum change creates thrust.'],lesson:'All these stages operate together, continuously. The moving marker is a learning tour, not timed strokes. This is a simplified two-stream turbofan: bypass air goes around the hot core. Real engines may have multiple shafts turning at different speeds.',use:'Airliners and other aircraft',trade:'Excellent for fast flight; noise, high temperatures and complex materials matter.'
  },
  steam:{
    name:'Steam engine',tag:'Make heat outside the cylinder',family:'piston',period:360,energy:'External heat → steam → shaft work',parts:['boiler','valve','piston','rod','crank'],stages:['Steam admission','Expansion','Exhaust / return'],why:['The valve admits high-pressure steam from the boiler. The piston begins its power stroke.','Admission is cut off. Trapped steam expands and continues pushing the piston.','The exhaust path opens. Flywheel energy carries the piston back, pushing spent steam out.'],lesson:'This single-acting model receives steam on one side of the piston. A boiler makes steam outside the cylinder. Many real engines are double-acting, using both sides; this is not one of those. Exhaust may go to atmosphere or a condenser. A boiler needs pressure controls and safety equipment.',use:'Historic locomotives, heritage machinery and teaching rigs',trade:'Can use many heat sources; boilers are bulky and require strict pressure safety.'
  },
  electric:{
    name:'Electric motor',tag:'A field becomes a turning force',family:'electric',period:360,energy:'Electricity → magnetic field → shaft work',parts:['stator','magnet','power'],stages:['Field position 1','Field position 2','Field position 3'],why:['The controller energizes coils, creating a magnetic field.','Current shifts to the next coils. The field turns and attracts the rotor onward.','The switching pattern repeats and the rotor continues rotating.'],lesson:'This is an illustrative permanent-magnet motor with a rotating stator field. Electrical switching keeps the field ahead of the rotor to create torque. There is no intake, combustion or exhaust. An electric motor is included for comparison, not as a heat engine.',use:'Electric vehicles, fans, pumps and robotics',trade:'Efficient and controllable; needs an electrical source, power electronics and cooling.'
  }
}
// JOURNEY CONTENT: title, concept, explanation, equation, experiment.
const course=[
['Start with a push','Force','A force is a push or pull. It can speed up, slow down or change the direction of an object. Gas pressure acting on a piston creates a force.','F = m × a','Try: double the force in the workshop below. What happens to torque?'],
['A push that turns','Torque','Torque is the turning effect of a force. A longer perpendicular lever arm gives more torque for the same force. A force pointing through the pivot gives no torque.','τ = F × perpendicular distance','Try: keep force fixed and double the lever arm.'],
['Movement with effort','Work','Mechanical work transfers energy when a force moves something. For a constant force in the direction of motion, multiply force by distance. Holding a still load uses no mechanical work on that load.','W = F × distance','Example: 100 N through 0.2 m transfers 20 joules.'],
['How quickly work happens','Power','Power is the rate of doing work. The same work done in half the time needs twice the average power. For a rotating shaft, power depends on both torque and rotational speed.','P = W / time = τ × ω','Try: raise RPM while keeping torque fixed.'],
['Energy changes clothes','Energy conversion','An engine does not create energy. Fuel stores chemical energy. Combustion releases heat, gas does work, and the shaft carries mechanical energy. Some energy leaves in cooling, exhaust and friction.','Energy in = useful output + losses','A motor starts with electrical energy, not fuel heat.'],
['Pressure makes a push','Pressure','Pressure is force per unit area. High gas pressure above a piston can push it down. Net force depends on the pressure difference across it, not just one side.','F = Δp × area','Larger piston area gives more force at the same pressure difference.'],
['Turn down into around','Crank-slider','The piston slides in a cylinder. A connecting rod joins it to an offset crank pin. Turning the crank forces the piston up and down; piston force can also turn the crank.','Stroke = 2 × crank radius','In the lab, pause and drag the hand-crank slider through one turn.'],
['Four jobs, two turns','Four strokes','Intake fills the cylinder. Compression squeezes the mixture. Power uses expanding burning gas. Exhaust clears the cylinder. A four-stroke cycle takes 720 crank degrees.','1 cycle = 2 crank revolutions','Select petrol. Inspect each stroke and check which valve is open.'],
['Why does a valve open?','Valve timing','A crankshaft drives the camshaft at half speed in a four-stroke engine. A cam lobe lifts a follower and opens the valve against its spring. The spring closes it. The small cam sketch in the lab shows this cause and effect.','Cam RPM = crank RPM / 2','Select Intake: the cam lifts the valve as the piston moves down.'],
['Read the loop','PV diagrams','A pressure-volume diagram plots gas pressure vertically and cylinder volume horizontally. The area enclosed by a closed loop represents net work for that ideal cycle. Our moving plot is qualitative, not measured data.','Work = ∫ p dV','Watch the dot move as you turn the crank. Compression shrinks volume.'],
['Twice as often?','Two-stroke engines','A two-stroke combines tasks. Near bottom dead centre, exhaust and transfer can overlap. Ports are opened by piston motion. A power event occurs every revolution, but that does not guarantee twice the useful power.','1 cycle = 1 crank revolution','Compare the two-stroke and four-stroke models.'],
['No spark required','Diesel engines','Air is compressed until hot. Fuel is injected and ignites in that hot air. Diesel engines usually use higher compression ratios than spark-ignition petrol engines.','Compression → hot air → fuel ignition','Compare spark plug and injector in the lab.'],
['Change the mechanism','Rotary, jet, steam and motor','A rotary engine uses orbiting chambers. A turbofan heats a continuous flow. Steam brings heat from an external boiler. A motor uses magnetic fields. Similar goals do not mean identical cycles.','Follow the energy path','Explore all four models; tap every named part.'],
['Trade speed for torque','Gear ratios','A small driver turning a larger driven gear reduces output speed and increases ideal output torque. Power is not multiplied: real gears lose some power to friction. External gear pairs turn in opposite directions.','Ratio = driven teeth / driver teeth','Use the gear workshop. Try 20 driving 40 teeth.'],
['Will the part survive?','Stress and strain','Average axial stress is force divided by area. Strain is length change divided by original length. Elastic deformation recovers when unloaded. These simple equations do not capture bending, fatigue or stress concentrations.','σ = F / A; ε = ΔL / L','Try doubling the loaded area in the stress workshop.'],
['Build in a margin','Factor of safety','A simple factor of safety is allowable material strength divided by calculated working stress. It is a margin, not a guarantee. Real machine design also checks fatigue, temperature, defects and load uncertainty.','FoS = strength / working stress','Finish the quiz. Revisit any idea you cannot explain in your own words.']];
// QUIZ DATA: question, options, correct index, explanation.
const questions=[
['What does torque describe?',['A turning effect','Only speed','Only temperature'],0,'Torque is the turning effect of force about an axis.'],
['How many crank turns in a four-stroke cycle?',['One','Two','Four'],1,'Four strokes need 720 degrees, or two crankshaft turns.'],
['What directly pushes the piston on the power stroke?',['The spark plug touching it','High-pressure expanding gas','The exhaust pipe'],1,'The spark starts combustion; gas pressure creates the force.'],
['What normally ignites fuel in a diesel?',['Hot compressed air','A spark plug','Cold intake air'],0,'Fuel is injected into air heated by compression.'],
['In the shown two-stroke, what opens the ports?',['A camshaft','Piston movement','A battery'],1,'The piston uncovers and covers the ports.'],
['What does a turbofan turbine drive?',['The compressor and fan','Only the landing gear','Nothing'],0,'Turbine work is transmitted through shafts to compressor and fan.'],
['One rotor turn in a Wankel means how many output-shaft turns?',['One','Two','Three'],2,'The eccentric shaft turns three times per rotor revolution.'],
['Where is heat added in a steam engine system?',['Only inside the piston','In an external boiler','Nowhere'],1,'Steam is generated in a boiler outside the cylinder.'],
['An electric motor mainly converts…',['Electrical energy to shaft work','Fuel to steam','Noise to heat'],0,'Magnetic forces convert electrical input into mechanical output.'],
['A 20-tooth gear drives a 40-tooth gear. Ideal output speed is…',['Double','Half','Unchanged'],1,'The 2:1 reduction halves speed and doubles ideal torque.'],
['Force is unchanged. Loaded area doubles. Average stress…',['Doubles','Halves','Stays the same'],1,'Stress equals force divided by area.'],
['Strength is 200 MPa, stress is 50 MPa. Simple FoS is…',['0.25','4','250'],1,'200 divided by 50 equals 4.'],
['What is power?',['Work per unit time','Force per unit area','Distance only'],0,'Power measures how quickly energy is transferred or work is done.'],
['What does the area inside an ideal PV cycle represent?',['Net work','Engine mass','Crank speed'],0,'The loop area represents net work in that ideal cycle.'],
['Does a high FoS alone guarantee a safe machine?',['Yes, always','No','Only if it is heavy'],1,'Fatigue, defects, thermal effects and uncertain loads also matter.']];
const glossary={
  'Bore':'The inside diameter of a cylinder.','Stroke':'Distance the piston travels between its highest and lowest points.','TDC':'Top dead centre: the piston is at its highest position.','BDC':'Bottom dead centre: the piston is at its lowest position.','Displacement':'Volume swept by the piston; piston area multiplied by stroke.','Compression ratio':'Largest cylinder volume divided by smallest cylinder volume.','RPM':'Revolutions per minute: how fast a shaft turns.','Torque':'The turning effect of a force, measured in newton-metres.','Power':'Rate of energy transfer, measured in watts.','Work':'Energy transferred by a force acting through a distance.','Pressure':'Force per unit area, measured in pascals.','Camshaft':'A shaft with shaped lobes that time valve motion.','Flywheel':'A rotating mass that stores energy and smooths speed changes.','Scavenging':'Replacing burnt gases with fresh charge in a cylinder.','Apex seal':'A seal at a rotary rotor tip that separates adjacent chambers.','Thrust':'A force that propels a vehicle, such as from accelerating air.','Bypass ratio':'Air mass flow around the jet core divided by flow through it.','Stator':'The stationary part of an electric motor.','Rotor':'The rotating part of a motor or rotary machine.','Efficiency':'Useful energy output divided by energy input.','Stress':'Internal force per area in a material.','Strain':'Relative change in length; it has no unit.','Factor of safety':'Strength divided by working stress in a simple strength check.','Gear ratio':'Driven gear tooth count divided by driver tooth count for one pair.','Heat':'Energy transferred because of a temperature difference.','PV diagram':'A plot of pressure against volume; an ideal cycle loop shows net work.'
};
let audio,hum,gain,muted=true,labs=[];
function audioStart(){
  try{
    if(!audio){
      audio=new (window.AudioContext||window.webkitAudioContext)();
      hum=audio.createOscillator();
      gain=audio.createGain();
      let f=audio.createBiquadFilter();
      f.type='lowpass';
      f.frequency.value=180;
      hum.type='triangle';
      hum.connect(f);
      f.connect(gain);
      gain.connect(audio.destination);
      gain.gain.value=0;
      hum.start()
    }
    audio.resume();
    muted=!muted;
    $('#sound').textContent=muted?'Sound off':'Sound on';
    $('#sound').setAttribute('aria-pressed',!muted)
  }
  catch(e){
    $('#sound').textContent='Audio unavailable'
  }
}
// Canvas primitives keep each cutaway readable and easy to extend.
function line(c,x,y,X,Y,color,w=2){
  c.strokeStyle=color;
  c.lineWidth=w;
  c.beginPath();
  c.moveTo(x,y);
  c.lineTo(X,Y);
  c.stroke()
}
function box(c,x,y,w,h,color){
  c.fillStyle=color;
  c.fillRect(x,y,w,h)
}
function circle(c,x,y,r,color,fill=false){
  c.beginPath();
  c.arc(x,y,r,0,Math.PI*2);
  c.strokeStyle=color;
  c.fillStyle=color;
  c.lineWidth=2;
  fill?c.fill():c.stroke()
}
function text(c,t,x,y,color='#a5c1cf',size=10){
  c.font=size+'px monospace';
  c.fillStyle=color;
  c.fillText(t,x,y)
}
function arrow(c,x,y,X,Y,color){
  line(c,x,y,X,Y,color,2);
  let a=Math.atan2(Y-y,X-x);
  line(c,X,Y,X-8*Math.cos(a-.5),Y-8*Math.sin(a-.5),color);
  line(c,X,Y,X-8*Math.cos(a+.5),Y-8*Math.sin(a+.5),color)
}
class Lab{
  constructor(root,key){
    this.root=root;
    this.key=key;
    this.phase=0;
    this.rpm=600;
    this.cycles=0;
    this.slow=true;
    this.paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.xray=true;
    this.lastStage=-1;
    this.setup()
  }
  setup(){
    this.slow=true;
    this.xray=true;
    let e=engines[this.key];
    this.root.innerHTML='<div class="panel lab"><label>Choose an engine<select aria-label="Engine type">'+Object.entries(engines).map(([k,v])=>'<option value="'+k+'" '+(k===this.key?'selected':'')+'>'+v.name+'</option>').join('')+'</select></label><div class="eyebrow">'+e.tag+'</div><h2>'+e.name+'</h2><div class="labgrid"><div><div class="canvasbox"><canvas class="engine" width="600" height="460" role="img" aria-label="Animated '+e.name+' cutaway. Use the part buttons below to inspect components."></canvas></div><div class="metrics"><div><strong class="rpm">600</strong><small>SHAFT RPM</small></div><div><strong class="degree">0°</strong><small>REFERENCE ANGLE</small></div><div><strong class="cycles">0</strong><small class="cyclelabel">'+(e.family==='jet'?'TOURS':e.family==='electric'?'ROTATIONS':'CYCLES')+'</small></div></div></div><div><div class="stages">'+e.stages.map((n,i)=>'<button data-stage="'+i+'">'+(i+1)+'. '+n+'</button>').join('')+'</div><div class="stage" aria-live="off"><strong class="stage-name"></strong><p class="stage-why"></p></div><label>Throttle / target speed <output class="target">600 RPM</output><input class="throttle" aria-label="Target RPM" type="range" min="120" max="3000" step="30" value="600"></label><div class="tools"><button class="slow" aria-pressed="true">Slow ×0.05</button><button class="pause">Pause</button><button class="xray" aria-pressed="true">X-ray</button></div><label>Turn the shaft by hand <output class="handvalue">0°</output><input class="hand" aria-label="Hand crank angle" type="range" min="0" max="'+(e.period-1)+'" value="0"></label><p class="fine">Drag to pause and inspect. RPM is shaft speed; slow motion changes playback only. '+(e.family==='jet'?'All flow stages run continuously. Tour counter is not a physical engine cycle.':e.family==='rotary'?'Reference cycle follows one rotor face over three shaft turns.':e.family==='electric'?'Stage names show field positions, not combustion strokes.':'Idealized timing; not a performance simulation.')+'</p></div></div><h3>Touch the machine</h3><p class="fine">Tap a glowing part in the drawing, or choose its name. Learn what it does and why it exists.</p><div class="parts">'+e.parts.map(p=>'<button data-part="'+p+'">'+p.charAt(0).toUpperCase()+p.slice(1)+'</button>').join('')+'</div><div class="partinfo" aria-live="polite"><strong>Follow the energy.</strong><p>'+e.energy+'</p></div>'+(e.family==='piston'?'<h3>Pressure × volume</h3><canvas class="pv" width="500" height="190" role="img" aria-label="Qualitative pressure-volume loop with a moving cycle marker"></canvas><p class="fine">Qualitative teaching loop. Axes are relative, not measured pressure or volume. No real efficiency or power can be read from this plot.</p>':'')+'<details><summary>Understand this engine</summary><p>'+e.lesson+'</p><p><b>Common uses:</b> '+e.use+'</p><p><b>Trade-off:</b> '+e.trade+'</p></details></div>';
    this.c=this.root.querySelector('canvas.engine').getContext('2d');
    this.q=s=>this.root.querySelector(s);
    this.q('select').onchange=ev=>{
      this.key=ev.target.value;
      store.set('engine',this.key);
      this.phase=0;
      this.cycles=0;
      this.lastStage=-1;
      this.setup()
    };
    this.q('.throttle').oninput=()=>this.q('.target').textContent=this.q('.throttle').value+' RPM';
    this.q('.slow').onclick=()=>{
      this.slow=!this.slow;
      this.q('.slow').setAttribute('aria-pressed',this.slow)
    };
    this.q('.pause').onclick=()=>{
      this.paused=!this.paused;
      this.pauseUI()
    };
    this.q('.xray').onclick=()=>{
      this.xray=!this.xray;
      this.q('.xray').setAttribute('aria-pressed',this.xray);
      this.q('.xray').textContent=this.xray?'X-ray':'Solid'
    };
    this.q('.hand').oninput=()=>{
      this.phase=+this.q('.hand').value;
      this.paused=true;
      this.pauseUI();
      this.draw()
    };
    this.root.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{
      let n=+b.dataset.stage;this.phase=this.key==='two'?[60,180,270,351][n]:this.key==='steam'?[30,120,270][n]:(n+.5)*e.period/e.stages.length;this.paused=true;this.pauseUI();this.draw()
    });
    this.root.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>this.part(b.dataset.part));
    this.q('canvas.engine').onclick=ev=>{
      let r=this.q('canvas.engine').getBoundingClientRect(),x=(ev.clientX-r.left)*600/r.width,y=(ev.clientY-r.top)*460/r.height;
      if(this.points?.length){
        let p=this.points.reduce((a,b)=>Math.hypot(b[1]-x,b[2]-y)<Math.hypot(a[1]-x,a[2]-y)?b:a);
        this.part(p[0])
      }
    };
    this.pauseUI();
    this.draw()
  }
  pauseUI(){
    this.q('.pause').textContent=this.paused?'Resume':'Pause';
    this.q('.pause').setAttribute('aria-pressed',this.paused)
  }
  part(p){
    this.q('.partinfo').innerHTML='<strong>'+p.charAt(0).toUpperCase()+p.slice(1)+'</strong><p>'+descriptions[p]+'</p>';
    this.root.querySelectorAll('[data-part]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.part===p))
  }
  stage(){
    let e=engines[this.key],f=this.phase/e.period;
    return this.key==='two'?(f<.43?0:f<.6?1:f<.96?2:3):this.key==='steam'?(f<.18?0:f<.5?1:2):Math.min(e.stages.length-1,Math.floor(f*e.stages.length))
  }
  update(dt){
    this.rpm+=(+this.q('.throttle').value-this.rpm)*(1-Math.exp(-dt*4));
    if(!this.paused){
      this.phase+=dt*this.rpm*6*(this.slow?.05:1);
      let period=engines[this.key].period;
      while(this.phase>=period){
        this.phase-=period;
        this.cycles++
      }
    }
    this.draw()
  }
  draw(){
    let c=this.c,e=engines[this.key],a=this.phase*Math.PI/180,s=this.stage(),accent=getComputedStyle(document.documentElement).getPropertyValue('--a').trim(),colors=['#77f5ce','#90baff','#ffba70','#f49bba'];
    this.color=colors[s%4];
    c.clearRect(0,0,600,460);
    c.strokeStyle='#8ac0d00b';
    c.lineWidth=1;
    for(let x=20;x<600;x+=25)line(c,x,0,x,460,'#8ac0d011',1);
    for(let y=20;y<460;y+=25)line(c,0,y,600,y,'#8ac0d011',1);
    if(e.family==='piston')this.piston(c,a,s);
    else if(e.family==='rotary')this.rotary(c,a,s);
    else if(e.family==='jet')this.jet(c,a,s);
    else this.motor(c,a,s);
    text(c,'SCHEMATIC / NOT TO SCALE',20,441,accent,10);
    if(s!==this.lastStage){
      this.q('.stage-name').textContent=e.stages[s];
      this.q('.stage-why').textContent=e.why[s];
      this.root.querySelectorAll('[data-stage]').forEach((b,i)=>b.setAttribute('aria-pressed',i===s));
      this.lastStage=s
    }
    this.q('.rpm').textContent=Math.round(this.rpm);
    this.q('.degree').textContent=Math.floor(this.phase)+'°';
    this.q('.cycles').textContent=this.cycles;
    this.q('.hand').value=Math.floor(this.phase);
    this.q('.handvalue').textContent=Math.floor(this.phase)+'°';
    if(e.family==='piston')this.pv(s)
  }
  piston(c,a,s){
    let steam=this.key==='steam',two=this.key==='two',diesel=this.key==='diesel',x=300+43*Math.sin(a),y=340-43*Math.cos(a),pin=340-43*Math.cos(a)-Math.sqrt(145**2-(43*Math.sin(a))**2),top=pin-30;
    box(c,206,85,188,202,'#172f40');
    box(c,223,91,154,197,'#081a25');
    box(c,224,94,152,Math.max(0,top-94),this.color+'55');
    for(let z=104;z<270;z+=18){
      line(c,200,z,218,z,'#6b8c9e',4);
      line(c,382,z,400,z,'#6b8c9e',4)
    }
    line(c,220,90,220,288,'#88a9b9',5);
    line(c,380,90,380,288,'#88a9b9',5);
    circle(c,300,340,58,'#46677b');
    circle(c,300,340,48,'#294b60');
    line(c,300,340,x,y,'#91b3c6',18);
    line(c,300,pin,x,y,'#aac6d6',12);
    box(c,229,top,142,43,'#a0bbcb');
    for(let z=7;z<24;z+=7)line(c,230,top+z,370,top+z,'#273e4e',3);
    circle(c,300,pin,6,'#0c2230',true);
    circle(c,x,y,7,'#e0f0fa',true);
    circle(c,300,340,10,'#07121b',true);
    if(!two&&!steam){
      let intake=s===0,exhaust=s===3;
      for(let [vx,on,col] of [[253,intake,'#77f5ce'],[347,exhaust,'#f49bba']]){
        line(c,vx,45,vx,94+(on?10:0),'#a8c9d6',5);
        line(c,vx-12,94+(on?10:0),vx+12,94+(on?10:0),col,5);
        let camA=a/2+(vx===253?0:Math.PI);
        circle(c,vx,34,15,'#658da3');
        line(c,vx,34,vx+17*Math.sin(camA),34+17*Math.cos(camA),on?col:'#9fb9c7',7)
      }
      text(c,'CAMS: HALF SHAFT SPEED',167,17,'#8daab9',9);
      line(c,300,45,300,91,diesel?'#77f5ce':'#fff0a5',7);
      text(c,diesel?'INJECTOR':'SPARK',410,70);
      line(c,310,65,402,65,'#55778b');
      if(s===2&&this.phase<390){
        for(let i=0;i<5;i++)line(c,300,94,282+i*9,118,this.color,2)
      }
      if(intake)arrow(c,170,80,248,108,'#77f5ce');
      if(exhaust)arrow(c,352,108,430,80,'#f49bba');
      this.points=[['piston',300,top+20],['rod',310,265],['crank',300,350],['intake',252,68],['exhaust',347,68],[diesel?'injector':'spark',300,65]]
    }
    if(two){
      box(c,205,216,23,32,'#77f5ce');
      box(c,373,204,24,34,'#f49bba');
      line(c,300,54,300,91,'#fff0a5',6);
      text(c,'TRANSFER',100,246,'#77f5ce');
      text(c,'EXHAUST',409,222,'#f49bba');
      if(s===1){
        arrow(c,180,235,257,235,'#77f5ce');
        arrow(c,350,220,430,220,'#f49bba')
      }
      this.points=[['piston',300,top+20],['rod',310,270],['crank',300,350],['ports',213,230],['spark',300,70]]
    }
    if(steam){
      box(c,37,120,108,138,'#284556');
      circle(c,92,120,54,'#7295aa');
      line(c,145,145,200,145,'#90baff',10);
      line(c,200,145,200,80,'#90baff',10);
      line(c,200,80,253,80,'#90baff',10);
      box(c,244,75,22,30,s<2?'#90baff':'#f49bba');
      text(c,'BOILER',62,216);
      text(c,'HEAT IN',62,285,'#ffba70');
      arrow(c,90,275,90,238,'#ffba70');
      if(s===0)arrow(c,250,90,250,125,'#90baff');
      if(s===2)arrow(c,347,100,428,85,'#f49bba');
      this.points=[['boiler',90,170],['valve',254,85],['piston',300,top+20],['rod',310,270],['crank',300,350]]
    }
    text(c,'PISTON',420,170);
    line(c,380,top+15,412,170,'#537a90');
    text(c,'CRANKSHAFT',385,373);
    text(c,'ROD',402,290);
    if(!this.xray){
      box(c,209,100,182,188,'#27485ae8');
      text(c,'CYLINDER BLOCK',230,190,'#bad0dc',12);
      text(c,'Select X-ray to look inside',226,213,'#91aab9',9)
    }
    text(c,'↑ TDC',454,104);
    text(c,'↓ BDC',454,247)
  }
  rotary(c,a,s){
    let cx=300+18*Math.cos(a),cy=230+18*Math.sin(a),R=116;
    c.beginPath();
    for(let t=0;t<=Math.PI*6+.02;t+=.02){
      let x=300+18*Math.cos(t)+R*Math.cos(t/3),y=230+18*Math.sin(t)+R*Math.sin(t/3);
      t?c.lineTo(x,y):c.moveTo(x,y)
    }
    c.closePath();
    c.fillStyle='#183346';
    c.fill();
    c.strokeStyle='#91b8ca';
    c.lineWidth=5;
    c.stroke();
    c.beginPath();
    for(let k=0;k<3;k++){
      let b=a/3+k*Math.PI*2/3,x=cx+R*Math.cos(b),y=cy+R*Math.sin(b);
      k?c.lineTo(x,y):c.moveTo(x,y)
    }
    c.closePath();
    c.fillStyle=this.xray?'#476d80aa':'#7393a8';
    c.fill();
    c.strokeStyle=this.color;
    c.lineWidth=4;
    c.stroke();
    circle(c,cx,cy,25,'#b2cad8');
    circle(c,300,230,7,'#77f5ce',true);
    line(c,300,230,cx,cy,'#ffba70',6);
    box(c,185,155,20,34,'#77f5ce');
    box(c,185,273,20,34,'#f49bba');
    text(c,'INTAKE',94,170,'#77f5ce');
    text(c,'EXHAUST',92,300,'#f49bba');
    text(c,'APEX SEALS',374,118);
    text(c,'ROTOR: 1 TURN',365,352);
    text(c,'SHAFT: 3 TURNS',365,371);
    line(c,430,228,449,228,'#fff0a5',7);
    text(c,'PLUG',458,232);
    this.points=[['rotor',330,190],['shaft',300,235],['spark',445,230],['ports',190,170]]
  }
  jet(c,a,s){
    c.beginPath();
    c.moveTo(55,107);
    c.quadraticCurveTo(280,40,534,148);
    c.lineTo(507,322);
    c.quadraticCurveTo(270,415,55,352);
    c.closePath();
    c.strokeStyle='#7198ac';
    c.lineWidth=5;
    c.stroke();
    if(!this.xray){
      c.fillStyle='#294c5d99';
      c.fill()
    }
    for(let yy of [112,352]){
      for(let i=0;i<4;i++){
        let xx=80+((a*18+i*115)%450);
        arrow(c,xx,yy,xx+32,yy,'#77f5ce')
      }
    }
    box(c,140,185,349,95,'#112734');
    line(c,125,230,477,230,'#9abaca',6);
    for(let x=170;x<270;x+=20){
      let h=29-7*Math.cos(a+x);
      line(c,x,230-h,x+8,230+h,'#91baff',6)
    }
    for(let x=390;x<450;x+=20){
      line(c,x,205+7*Math.sin(a),x+9,260-7*Math.sin(a),'#ffba70',6)
    }
    for(let i=0;i<8;i++){
      let b=a+i*Math.PI/4;
      line(c,125,230,125+14*Math.cos(b),230+108*Math.sin(b),'#b4d1e0',7)
    }
    c.fillStyle='#ffac6577';
    c.beginPath();
    c.moveTo(285,205);
    c.lineTo(365+12*Math.sin(a*3),230);
    c.lineTo(285,257);
    c.fill();
    arrow(c,470,230,548,230,'#ffba70');
    text(c,'FAN',91,395);
    text(c,'COMPRESSOR',163,308);
    text(c,'BURNER',290,180,'#ffba70');
    text(c,'TURBINE',386,307);
    text(c,'NOZZLE',488,286);
    text(c,'BYPASS AIR → THRUST',225,87,'#77f5ce');
    this.points=[['fan',120,230],['compressor',220,230],['burner',325,230],['turbine',419,230],['nozzle',504,230]]
  }
  motor(c,a,s){
    circle(c,300,230,138,'#668fa5');
    circle(c,300,230,115,'#36576e');
    for(let i=0;i<6;i++){
      let b=i*Math.PI/3,x=300+124*Math.cos(b),y=230+124*Math.sin(b);
      circle(c,x,y,23,(i%3===s)?this.color:'#365a70',true);
      text(c,['A','B','C'][i%3],x-4,y+4,'#07121b',13)
    }
    c.save();
    c.translate(300,230);
    c.rotate(a);
    box(c,-78,-23,78,46,'#f49bba');
    box(c,0,-23,78,46,'#90baff');
    text(c,'N',-55,5,'#07121b',19);
    text(c,'S',35,5,'#07121b',19);
    c.restore();
    circle(c,300,230,12,'#d2e8f4',true);
    arrow(c,300+90*Math.cos(a),230+90*Math.sin(a),300+90*Math.cos(a+.45),230+90*Math.sin(a+.45),this.color);
    if(!this.xray){
      circle(c,300,230,106,'#294d60',true);
      text(c,'MOTOR HOUSING',250,235,'#c4dce7',12)
    }
    text(c,'STATOR COILS',63,95);
    text(c,'PERMANENT-MAGNET ROTOR',179,407);
    box(c,25,340,104,44,'#25475a');
    text(c,'CONTROLLER',33,366);
    line(c,128,361,207,305,'#77f5ce',2);
    this.points=[['stator',180,170],['magnet',300,230],['power',77,361]]
  }
  // Qualitative cycle: volume follows the piston; pressure is a normalized idealization.
  pv(){
    let c=this.q('.pv').getContext('2d'),period=engines[this.key].period;
    const state=deg=>{
      let a=deg*Math.PI/180,v=.08+.92*(1-Math.cos(a))/2,f=deg/period,p;
      if(this.key==='steam')p=f<.18?.8:f<.5?.8*Math.pow(.344/v,1.15):.055;
      else if(this.key==='two')p=f<.43?.96*Math.pow(.08/v,1.22):f<.6?.045:f<.96?.03*Math.pow(1/v,1.25):.96;
      else if(deg<180)p=.035;
      else if(deg<360)p=.03*Math.pow(1/v,1.25);
      else if(deg<540){
        p=this.key==='diesel'?(v<.18?.71:.71*Math.pow(.18/v,1.22)):.96*Math.pow(.08/v,1.22)
      }
      else p=.055;
      return [v,Math.min(.98,p)]
    };
    const pos=st=>[55+st[0]*400,159-st[1]*135];
    c.clearRect(0,0,500,190);
    arrow(c,45,162,480,162,'#607e90');
    arrow(c,45,162,45,15,'#607e90');
    text(c,'VOLUME →',375,183);
    text(c,'P',18,24);
    text(c,'RELATIVE / ILLUSTRATIVE',91,22,'#85a6b8',10);
    c.beginPath();
    for(let d=0;d<=period;d+=period/360){
      let [x,y]=pos(state(d));
      d?c.lineTo(x,y):c.moveTo(x,y)
    }
    c.strokeStyle='#668ca1';
    c.lineWidth=2;
    c.stroke();
    let [x,y]=pos(state(this.phase));
    circle(c,x,y,5,this.color,true)
  }
}
let last=0;
function animate(t){
  let dt=last?Math.min(.05,(t-last)/1000):0;
  last=t;
  labs.forEach(l=>l.update(dt));
  if(audio){
    let l=labs[0];
    hum.frequency.setTargetAtTime(l?l.rpm/60:20,audio.currentTime,.1);
    gain.gain.setTargetAtTime(!muted&&l&&!l.paused?.035:0,audio.currentTime,.1)
  }
  requestAnimationFrame(animate)
}
let page='lab',journeyIndex=0,done=store.get('journey',[]),answers=store.get('answers',{
}),quizIndex=0;
function setTheme(name){
  let colors={
    mint:'#77f5ce',amber:'#ffc16e',ice:'#8dcaff',orchid:'#dbadff'
  };
  document.documentElement.style.setProperty('--a',colors[name]||colors.mint);
  store.set('theme',name)
}
// HASH ROUTES: each view renders without a build step or network request.
function navigate(p){
  page=p;
  location.hash=p;
  labs=[];
  $$('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===p));
  let v=$('#view');
  v.innerHTML='';
  if(p==='lab'){
    v.innerHTML='<div id="mainlab"></div>';
    labs=[new Lab($('#mainlab'),store.get('engine','petrol'))]
  }
  else if(p==='compare'){
    v.innerHTML='<div class="panel"><div class="eyebrow">Same goal. Different paths.</div><h2>Put two machines on the bench.</h2><p>Change each selector independently. Compare energy paths, moving parts, stages and trade-offs. RPM values are illustrative, not ratings of real machines.</p></div><div class="comparegrid"><div id="leftlab"></div><div id="rightlab"></div></div>';
    labs=[new Lab($('#leftlab'),'petrol'),new Lab($('#rightlab'),'electric')]
  }
  else if(p==='journey')journey();
  else if(p==='basics')basics();
  else if(p==='quiz')quiz();
  else if(p==='glossary')gloss();
  else lessons()
}
function journey(){
  let pct=Math.round(done.length/course.length*100);
  $('#view').innerHTML='<section class="panel"><div class="eyebrow">Your engineer’s field journal</div><h2>From a push to a powertrain.</h2><p>Sixteen small discoveries. Read, try, explain it in your own words, then mark a checkpoint. Completion tracks practice, not proof of mastery.</p><strong>'+done.length+' / '+course.length+' checkpoints · '+pct+'%</strong><div class="bar"><i style="width:'+pct+'%"></i></div><div class="journeylist">'+course.map((l,i)=>'<button data-lesson="'+i+'" '+(i===journeyIndex?'class="active"':'')+'>'+(done.includes(i)?'✓ ':'')+(i+1)+'. '+l[1]+'</button>').join('')+'</div><div id="journeylesson"></div></section>';
  $$('[data-lesson]').forEach(b=>b.onclick=()=>{
    journeyIndex=+b.dataset.lesson;journey()
  });
  let l=course[journeyIndex];
  $('#journeylesson').innerHTML='<span class="badge">CHECKPOINT '+(journeyIndex+1)+'</span><h2>'+l[0]+'</h2><p>'+l[2]+'</p><div class="formula">'+l[3]+'</div><div class="feedback">'+l[4]+'</div><div class="row" style="margin-top:20px"><button id="trylab">Open engine lab</button><button id="marklesson">'+(done.includes(journeyIndex)?'Reviewed ✓ / Next':'I tried it and can explain it →')+'</button></div>';
  $('#trylab').onclick=()=>navigate('lab');
  $('#marklesson').onclick=()=>{
    if(!done.includes(journeyIndex))done.push(journeyIndex);
    store.set('journey',done);
    journeyIndex=Math.min(course.length-1,journeyIndex+1);
    journey()
  };
  workshop($('#view'))
}
function basics(){
  $('#view').innerHTML='<div class="panel"><div class="eyebrow">Engine Basics / Your reference course</div><h2>Build your understanding, one idea at a time.</h2><p>Start at Force, or open Journey for a guided path. Every formula here states a simple ideal case; real design needs appropriate engineering checks.</p></div><div class="grid">'+course.map((l,i)=>'<article class="card"><span class="badge">'+String(i+1).padStart(2,'0')+' / '+l[1]+'</span><h3>'+l[0]+'</h3><p>'+l[2]+'</p><div class="equation">'+l[3]+'</div><p class="fine">'+l[4]+'</p></article>').join('')+'</div>';
  workshop($('#view'))
}
function workshop(parent){
  let el=document.createElement('section');
  el.className='panel';
  el.innerHTML='<div class="eyebrow">DO → SEE → UNDERSTAND</div><h2>The cause-and-effect workbench</h2><div class="grid"><div><h3>Leverage & power</h3><label>Force (N)<input id="force" type="range" min="10" max="500" value="100"></label><label>Perpendicular arm (m)<input id="arm" type="range" min="1" max="100" value="20"></label><label>Speed (RPM)<input id="speed" type="range" min="60" max="3000" value="600"></label><p id="leverout"></p></div><div><h3>Trade speed for torque</h3><label>Driver teeth<input id="driver" type="range" min="10" max="80" value="20"></label><label>Driven teeth<input id="driven" type="range" min="10" max="80" value="40"></label><p id="gearout"></p><p class="fine">Ideal external gear pair. Input 600 RPM and 10 N·m. No friction losses included.</p></div><div><h3>Will it carry the load?</h3><label>Axial load (N)<input id="load" type="range" min="100" max="10000" step="100" value="1000"></label><label>Area (mm²)<input id="area" type="range" min="10" max="200" value="20"></label><p id="stressout"></p><p class="fine">Illustrative strength 200 MPa. Pure axial loading only. Not a safety or material recommendation.</p></div></div>';
  parent.append(el);
  function update(){
    let F=+$('#force').value,d=+$('#arm').value/100,n=+$('#speed').value,T=F*d;
    $('#leverout').textContent=F+' N × '+d.toFixed(2)+' m = '+T.toFixed(1)+' N·m → '+(T*n*2*Math.PI/60/1000).toFixed(2)+' kW at '+n+' RPM';
    let a=+$('#driver').value,b=+$('#driven').value,ratio=b/a;
    $('#gearout').textContent=a+' → '+b+' teeth; ratio '+ratio.toFixed(2)+':1. Output '+(600/ratio).toFixed(0)+' RPM and '+(10*ratio).toFixed(1)+' N·m, opposite direction.';
    let load=+$('#load').value,area=+$('#area').value,stress=load/area;
    $('#stressout').textContent=load+' N / '+area+' mm² = '+stress.toFixed(1)+' MPa. Simple FoS = '+(200/stress).toFixed(2)+(stress>200?' — above illustrative strength.':' — check more than this number.')
  }
  el.querySelectorAll('input').forEach(i=>i.oninput=update);
  update()
}
function lessons(){
  $('#view').innerHTML='<div class="panel"><div class="eyebrow">Seven ways to make things move</div><h2>The engine field guide</h2><p>Understand the purpose before the parts. Each engine card connects its input energy to useful output.</p></div><div class="grid">'+Object.entries(engines).map(([k,e])=>'<article class="card"><span class="badge">'+e.family.toUpperCase()+'</span><h3>'+e.name+'</h3><div class="equation" style="font-size:15px">'+e.energy+'</div><p>'+e.lesson+'</p><p><b>Where:</b> '+e.use+'</p><p><b>Trade-off:</b> '+e.trade+'</p><button data-open="'+k+'">Explore this engine →</button></article>').join('')+'</div><div class="panel"><h3>A note on the drawings</h3><p>These are idealized learning schematics, not manufacturing drawings. Turbofan stages run at the same time. Rotary stages follow one conceptual chamber. Steam is single-acting. The electric machine is an illustrative permanent-magnet motor. PV loops are qualitative; they cannot predict power or efficiency.</p></div>';
  $$('[data-open]').forEach(b=>b.onclick=()=>{
    store.set('engine',b.dataset.open);navigate('lab')
  })
}
function quiz(){
  let answered=Object.keys(answers).length,score=Object.entries(answers).filter(([k,v])=>v===questions[k][2]).length,q=questions[quizIndex];
  $('#view').innerHTML='<section class="panel"><div class="eyebrow">Test the idea. Not your memory.</div><h2>The engineer’s checkpoint</h2><p>Saved score: '+score+' / '+questions.length+' · Answered '+answered+' / '+questions.length+'</p><progress value="'+answered+'" max="'+questions.length+'"></progress><div class="journeylist">'+questions.map((q,i)=>'<button data-q="'+i+'" '+(quizIndex===i?'class="active"':'')+'>'+(i+1)+(answers[i]!==undefined?' ✓':'')+'</button>').join('')+'</div><span class="badge">QUESTION '+(quizIndex+1)+' / '+questions.length+'</span><h2>'+q[0]+'</h2><div class="quizanswers">'+q[1].map((a,i)=>'<button data-answer="'+i+'" '+(answers[quizIndex]!==undefined?'disabled':'')+'>'+a+'</button>').join('')+'</div><div class="feedback" aria-live="polite">'+(answers[quizIndex]!==undefined?(answers[quizIndex]===q[2]?'Correct. ':'Not quite. Correct answer: '+q[1][q[2]]+'. ')+q[3]:'Choose an answer. Every attempt includes an explanation.')+'</div><div class="row" style="margin-top:18px"><button id="nextq">Next question →</button><button id="resetquiz">Reset quiz score</button></div><p class="fine">Score and answers stay only in this browser. Try again after reviewing the course.</p></section>';
  $$('[data-q]').forEach(b=>b.onclick=()=>{
    quizIndex=+b.dataset.q;quiz()
  });
  $$('[data-answer]').forEach(b=>b.onclick=()=>{
    answers[quizIndex]=+b.dataset.answer;store.set('answers',answers);quiz()
  });
  $('#nextq').onclick=()=>{
    quizIndex=(quizIndex+1)%questions.length;
    quiz()
  };
  $('#resetquiz').onclick=()=>{
    if(confirm('Reset all saved quiz answers on this device?')){
      answers={
      };
      store.set('answers',answers);
      quiz()
    }
  }
}
function gloss(){
  $('#view').innerHTML='<section class="panel"><div class="eyebrow">Translate the machine</div><h2>A pocket glossary.</h2><label for="search">Search a term or meaning</label><input type="search" id="search" placeholder="Try torque, piston, pressure…"><div id="terms"></div></section>';
  function filter(){
    let q=$('#search').value.toLowerCase(),list=Object.entries(glossary).filter(([k,v])=>(k+' '+v).toLowerCase().includes(q));
    $('#terms').innerHTML=list.length?list.map(([k,v])=>'<details open><summary>'+k+'</summary><p>'+v+'</p></details>').join(''):'<p>No matching terms. Try a broader word.</p>'
  }
  $('#search').oninput=filter;
  filter()
}
$('#sound').onclick=audioStart;
$('#theme').onchange=e=>setTheme(e.target.value);
$('#theme').value=store.get('theme','mint');
setTheme($('#theme').value);
$$('nav button').forEach(b=>b.onclick=()=>navigate(b.dataset.page));
window.addEventListener('hashchange',()=>{
  let p=location.hash.slice(1);if(p!==page&&['lab','journey','basics','lessons','compare','quiz','glossary'].includes(p))navigate(p)
});
navigate(['lab','journey','basics','lessons','compare','quiz','glossary'].includes(location.hash.slice(1))?location.hash.slice(1):'lab');
requestAnimationFrame(animate);
