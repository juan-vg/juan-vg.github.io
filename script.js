/* ============================================
   Juan Vela — CV Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initParticles();
    initNav();
    initTyping();
    initReveal();
    initCounters();
    initPDF();
    initFooterYear();
    initBackToTop();
    _0xA();_0xB();_0xC();
});

/* --- Theme Toggle --- */
function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    // Restore saved preference
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light');
    }

    btn.addEventListener('click', () => {
        document.body.classList.toggle('light');
        const isLight = document.body.classList.contains('light');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

/* --- Particle Background --- */
function initParticles() {
    // Skip on small screens for performance
    if (window.innerWidth < 768) return;
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 170, ${this.opacity})`;
            ctx.fill();
        }
    }

    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    const opacity = (1 - dist / 120) * 0.15;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 212, 170, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        animId = requestAnimationFrame(animate);
    }

    // Only animate when page is visible
    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            animate();
        } else {
            cancelAnimationFrame(animId);
        }
    });

    observer.observe(canvas);
    animate();
}

/* --- Navigation --- */
function initNav() {
    const nav = document.getElementById('nav');
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        nav.classList.toggle('scrolled', scrollY > 50);
        lastScroll = scrollY;
    }, { passive: true });

    // Mobile toggle
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
    });

    // Close menu on link click
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('open');
        });
    });
}

/* --- Terminal Typing Effect --- */
function initTyping() {
    const el = document.getElementById('typing');
    const phrases = [
        'building platforms that scale',
        'enabling dev teams to ship faster',
        'automating everything',
        'designing distributed systems',
        'hacking hardware for fun',
        'securing infrastructure',
        'turning coffee into YAML',
        'contributing to open source',
        'building drones with Arduino',
        'debugging like a detective',
        'making infrastructure immutable',
        'using AI as a force multiplier',
        'adapting to new paradigms',
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const current = phrases[phraseIndex];

        if (isDeleting) {
            el.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            el.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? 30 : 60;

        if (!isDeleting && charIndex === current.length) {
            delay = 2500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 500;
        }

        setTimeout(type, delay);
    }

    type();
}

/* --- Scroll Reveal --- */
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger siblings
                const siblings = entry.target.parentElement.querySelectorAll('.reveal');
                let delay = 0;
                siblings.forEach(sib => {
                    if (sib === entry.target) {
                        setTimeout(() => sib.classList.add('visible'), delay);
                    }
                });
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}

/* --- Animated Counters --- */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                const duration = 1500;
                const start = performance.now();

                function update(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out cubic
                    const ease = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(target * ease);

                    if (progress < 1) {
                        requestAnimationFrame(update);
                    }
                }

                requestAnimationFrame(update);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
}

/* --- PDF Download --- */
function initPDF() {
    const btn = document.getElementById('pdf-btn');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
        e.preventDefault();

        // Force all counters to their final values before printing
        document.querySelectorAll('.stat-number').forEach(el => {
            const target = el.getAttribute('data-target');
            if (target) el.textContent = target;
        });

        // Force all reveal animations to be visible
        document.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('visible');
        });

        window.print();
    });
}

/* --- Footer Year --- */
function initFooterYear() {
    const el = document.querySelector('.footer-year');
    if (el) el.textContent = `© ${new Date().getFullYear()}`;
}

/* --- Back to Top --- */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* --- Runtime Hooks --- */
function _0xA(){var _=["%c   _\n  (_)_   __\n  | \\ \\ / /\n  | |\\ V /\n  | | \\_/\n _/ |  juan-vg.github.io\n|__/\n\n%c Hey hacker! You found the console.\n There are more secrets hidden in this page...\n\n Hints:\n   - Try the Konami Code (you know the one)\n   - Click the terminal. It bites back.\n   - Check /robots.txt\n\n /* Built by Juan Vela \u2014 Platform Engineer & curious hacker */"];console.log(_[0],"color:#00d4aa;font-family:monospace;font-size:14px;font-weight:bold;","color:#8892a4;font-family:monospace;font-size:12px;")}

var _0xR=null;function _0xB(){var _s=[38,38,40,40,37,39,37,39,66,65],_p=0,_a=false;document.addEventListener("keydown",function(e){if(e.keyCode===_s[_p]){_p++;if(_p===_s.length){_p=0;_a=!_a;_a?_0xD():_0xE()}}else{_p=0}})}function _0xD(){document.body.classList.add("hacker-mode");_0xF();var f=document.createElement("div");f.className="hacker-flash";document.body.appendChild(f);setTimeout(function(){f.remove()},600)}function _0xE(){document.body.classList.remove("hacker-mode");_0xG()}function _0xF(){var c=document.createElement("canvas");c.id="matrix-rain";document.body.appendChild(c);var x=c.getContext("2d");function r(){c.width=window.innerWidth;c.height=window.innerHeight}r();window.addEventListener("resize",r);var ch="\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F30123456789ABCDEF<>/{}[]=$#@!&".split("");var fs=14,co=Math.floor(c.width/fs),dr=new Array(co).fill(1);function d(){x.fillStyle="rgba(0,0,0,0.05)";x.fillRect(0,0,c.width,c.height);x.font=fs+"px monospace";for(var i=0;i<dr.length;i++){var t=ch[Math.floor(Math.random()*ch.length)];x.fillStyle=Math.random()>0.98?"#ffffff":"rgba(0,212,170,"+(Math.random()*0.5+0.5)+")";x.fillText(t,i*fs,dr[i]*fs);if(dr[i]*fs>c.height&&Math.random()>0.975)dr[i]=0;dr[i]++}_0xR=requestAnimationFrame(d)}d()}function _0xG(){if(_0xR){cancelAnimationFrame(_0xR);_0xR=null}var c=document.getElementById("matrix-rain");if(c)c.remove()}

function _0xC(){var t=document.querySelector(".hero-terminal"),b=document.querySelector(".terminal-body");if(!t||!b)return;var _i=false,_il=null,_ch=[],_hi=-1,_oc=b.innerHTML;t.addEventListener("click",function(e){if(_i||e.target.closest("a"))return;_enter()});function _enter(){_i=true;t.classList.add("interactive");b.innerHTML="";_out("$ Entering interactive mode...","accent");_out('Type "help" for available commands. "exit" to return.',"dim");_out("");_mkIn();_foc()}function _exit(){_i=false;t.classList.remove("interactive");b.innerHTML=_oc;initTyping()}function _mkIn(){if(_il)_il.remove();_il=document.createElement("div");_il.className="terminal-line terminal-input-line";_il.innerHTML='<span class="prompt">$</span> <input type="text" class="terminal-input" spellcheck="false" autocomplete="off">';b.appendChild(_il);_il.querySelector("input").addEventListener("keydown",_hIn);t.addEventListener("click",_foc);b.scrollTop=b.scrollHeight}function _foc(){var inp=b.querySelector(".terminal-input");if(inp)inp.focus()}function _esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}function _hIn(e){var inp=e.target;if(e.key==="Enter"){var cmd=inp.value.trim();_il.innerHTML='<span class="prompt">$</span> <span class="cmd">'+_esc(cmd)+"</span>";_il=null;if(cmd){_ch.unshift(cmd);_hi=-1;_proc(cmd)}_mkIn();_foc()}else if(e.key==="ArrowUp"){e.preventDefault();if(_hi<_ch.length-1){_hi++;inp.value=_ch[_hi]}}else if(e.key==="ArrowDown"){e.preventDefault();if(_hi>0){_hi--;inp.value=_ch[_hi]}else{_hi=-1;inp.value=""}}else if(e.key==="Tab"){e.preventDefault();var p=inp.value.trim().toLowerCase(),m=Object.keys(_cm).filter(function(c){return c.startsWith(p)});if(m.length===1)inp.value=m[0];else if(m.length>1){_out(m.join("  "),"dim");b.scrollTop=b.scrollHeight}}else if(e.ctrlKey&&e.key==="l"){e.preventDefault();b.querySelectorAll(".terminal-line,.terminal-output,p").forEach(function(l){if(l!==_il)l.remove()})}}var _cm={help:function(){return[{t:"Available commands:",s:"accent"},{t:""},{t:"  help            Show this help message"},{t:"  whoami          About me"},{t:"  ls              List sections"},{t:"  cat <file>      Read a file (try: secret.txt, skills.json, stack.yml)"},{t:"  nmap juan-vg    Scan my ports"},{t:"  history         Career timeline"},{t:"  sudo hire juan  You know you want to"},{t:"  ping            Pong?"},{t:"  uname -a        System info"},{t:"  fortune         Random wisdom"},{t:"  clear           Clear terminal"},{t:"  exit            Exit interactive mode"},{t:""},{t:"  Pro tip: Arrow keys for history, Tab for autocomplete",s:"dim"}]},whoami:function(){return[{t:"Juan Vela",s:"accent"},{t:"Senior Platform Engineer @ Lansweeper"},{t:"Location: Malaga, Spain"},{t:"Groups: platform, sre, devops, opensource, hackers"},{t:""},{t:"Started coding at 14. Still can't stop."},{t:"Building platforms, breaking things, fixing them better."}]},ls:function(){return[{t:"drwxr-xr-x  about/"},{t:"drwxr-xr-x  experience/"},{t:"drwxr-xr-x  skills/"},{t:"drwxr-xr-x  projects/"},{t:"drwxr-xr-x  opensource/"},{t:"drwxr-xr-x  education/"},{t:"-rw-r--r--  secret.txt"},{t:"-rw-r--r--  skills.json"},{t:"-rw-r--r--  stack.yml"},{t:"-rw-------  .plan"}]},cat:function(a){var f=a[0];if(!f)return[{t:"cat: missing operand",s:"error"}];var _f={"secret.txt":[{t:"-----BEGIN SECRET MESSAGE-----",s:"dim"},{t:""},{t:"  If you're reading this, you're my kind of person."},{t:"  The curious ones who dig deeper."},{t:"  The ones who open DevTools before reading the page."},{t:"  The ones who check robots.txt for fun."},{t:""},{t:"  Welcome, fellow hacker.",s:"accent"},{t:""},{t:"  P.S. Try the Konami Code ;)",s:"dim"},{t:""},{t:"-----END SECRET MESSAGE-----",s:"dim"}],"skills.json":[{t:"{",s:"accent"},{t:'  "cloud":       ["AWS", "GCP"],'},{t:'  "orchestration": ["Kubernetes", "Docker", "Helm"],'},{t:'  "iac":         ["Terraform", "Terragrunt", "Crossplane"],'},{t:'  "languages":   ["Go", "Python", "TypeScript", "Bash"],'},{t:'  "cicd":        ["GitHub Actions", "ArgoCD", "Jenkins"],'},{t:'  "security":    ["Kyverno", "CHFI", "Digital Forensics"],'},{t:'  "hobby":       ["Arduino", "RPi", "Hardware Hacking", "CTFs"],'},{t:'  "superpower":  "turning coffee into YAML"',s:"accent"},{t:"}",s:"accent"}],"stack.yml":[{t:"apiVersion: career/v1",s:"accent"},{t:"kind: PlatformEngineer"},{t:"metadata:"},{t:"  name: juan-vela"},{t:"  labels:"},{t:"    role: senior-platform-engineer"},{t:"    company: lansweeper"},{t:"    location: malaga-spain"},{t:"spec:"},{t:"  replicas: 1  # sadly not horizontally scalable"},{t:"  caffeine:"},{t:'    requests: "50Mg"'},{t:'    limits: "unlimited"'},{t:"  readinessProbe:"},{t:"    exec:"},{t:'      command: ["coffee", "--check"]'},{t:"    initialDelaySeconds: 3600  # mornings are hard"}],".plan":[{t:"Keep building. Keep learning. Keep shipping."},{t:"Automate everything that moves."},{t:"If it doesn't move, monitor it until it does."}]};if(_f[f])return _f[f];return[{t:"cat: "+f+": No such file or directory",s:"error"}]},nmap:function(a){if(!a[0]||a[0]!=="juan-vg")return[{t:"Usage: nmap juan-vg",s:"error"}];return[{t:"Starting Nmap 7.94 ( https://nmap.org )",s:"dim"},{t:"Nmap scan report for juan-vg.github.io",s:"accent"},{t:"Host is up (0.001s latency)."},{t:""},{t:"PORT      STATE  SERVICE         VERSION"},{t:"22/tcp    open   ssh             OpenSSH 9.0 (Kubernetes)"},{t:"80/tcp    open   http            Platform-as-a-Service"},{t:"443/tcp   open   https           TLS 1.3 / Let's Encrypt"},{t:"1337/tcp  open   leet            Hacker-Mindset/2.0"},{t:"5000/tcp  open   devops          CI/CD Pipeline v3.14"},{t:"6443/tcp  open   kubernetes-api  K8s 1.30"},{t:"8080/tcp  open   automation       Terraform/Terragrunt"},{t:"9090/tcp  open   monitoring      Prometheus + Grafana"},{t:""},{t:"OS: Linux 6.x (Arch BTW)",s:"dim"},{t:"Uptime: 8+ years in production",s:"dim"},{t:""},{t:"Nmap done: 1 engineer scanned. 0 vulnerabilities found.",s:"accent"},{t:"(Well, maybe a weakness for craft beer)",s:"dim"}]},history:function(){return[{t:"  2017  BIFI \u2014 SysAdmin / DevOps Intern",s:"dim"},{t:"  2017  Hiberus / Brainy \u2014 System Administrator (DevOps)"},{t:"  2018  Privalia / Veepee \u2014 Systems / SysOps Engineer"},{t:"  2020  Geko Cloud \u2014 SysOps -> SRE Lead -> Cloud Architect"},{t:"  2023  Lansweeper \u2014 Senior Platform Engineer",s:"accent"},{t:""},{t:"Trajectory: always up, always learning",s:"dim"}]},sudo:function(a){if(a.join(" ")==="hire juan")return[{t:"[sudo] password for recruiter: ********",s:"dim"},{t:""},{t:"  ACCESS GRANTED",s:"accent"},{t:""},{t:"  Excellent choice! Connecting you now...",s:"accent"},{t:""},{t:"  -> LinkedIn: linkedin.com/in/juan-vela-bcn"},{t:"  -> GitHub:   github.com/juan-vg"},{t:""},{t:"  Let's build something great together.",s:"accent"}];if(a[0]==="rm"&&a[1]==="-rf"&&a[2]==="/")return[{t:"Nice try. This is a static site, not your production server.",s:"error"},{t:"(But I appreciate the audacity)",s:"dim"}];return[{t:"sudo: "+a.join(" ")+": command not found",s:"error"}]},ping:function(){return[{t:"PING juan-vg.github.io (185.199.108.153): 56 data bytes"},{t:"64 bytes: icmp_seq=0 ttl=64 time=0.042 ms"},{t:"64 bytes: icmp_seq=1 ttl=64 time=0.031 ms"},{t:"64 bytes: icmp_seq=2 ttl=64 time=0.028 ms"},{t:""},{t:"--- Pong! I'm alive and building cool stuff ---",s:"accent"}]},uname:function(a){return a[0]==="-a"?[{t:"Linux juan-vg 6.x-platform #1337 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux"}]:[{t:"Linux"}]},fortune:function(){var _f=["There are only two hard things in computer science: cache invalidation, naming things, and off-by-one errors.","It works on my machine. Ship the machine.","The best code is no code at all. The second best is code someone else maintains.","A container is just someone else's cgroup.","YAML: Yet Another Markup Language that will ruin your Friday.","There's no place like 127.0.0.1","Kubernetes: because sometimes you need 47 YAML files to deploy a hello world.","Terraform plan looks good? Deploy on Friday. What could go wrong?","The cloud is just someone else's computer... that you pay for by the millisecond.","In a world full of microservices, be a well-designed monolith.","git push --force: because some people just want to watch the world burn.","Debugging is like being the detective in a crime movie where you are also the murderer.","I don't always test my code, but when I do, I do it in production.","sudo make me a sandwich."];return[{t:_f[Math.floor(Math.random()*_f.length)],s:"accent"}]},clear:function(){b.querySelectorAll(".terminal-line,.terminal-output,p").forEach(function(l){if(l!==_il)l.remove()});return[]},exit:function(){setTimeout(_exit,100);return[{t:"Bye! Come back anytime.",s:"accent"}]},rm:function(a){if(a[0]==="-rf"&&(a[1]==="/"||a[1]==="/*"))return[{t:"rm: nice try. Permission denied.",s:"error"},{t:"(This isn't your prod server... right?)",s:"dim"}];return[{t:"rm: cannot remove '"+(a[0]||"")+"': Operation not permitted",s:"error"}]},pwd:function(){return[{t:"/home/juan/portfolio"}]},date:function(){return[{t:new Date().toString()}]},echo:function(a){return[{t:a.join(" ")}]},curl:function(a){if(a[0]==="https://juan-vg.github.io")return[{t:"You're already here! Look around.",s:"accent"}];return[{t:"curl: (6) Could not resolve host: "+(a[0]||"???"),s:"error"}]},ssh:function(){return[{t:"ssh: Connection established.",s:"accent"},{t:"Welcome to Juan's brain. It's a mess in here."},{t:"There are tabs open everywhere. Please close some."}]},top:function(){return[{t:"  PID  USER   %CPU  %MEM  COMMAND"},{t:"    1  juan    99.9  80.0  kubernetes"},{t:"    2  juan    85.0  60.0  terraform-plan"},{t:"    3  juan    70.0  40.0  debugging-yaml"},{t:"    4  juan    50.0  30.0  coffee-intake"},{t:"    5  juan    25.0  10.0  open-source-contributions"},{t:"    6  juan     5.0   5.0  sleep",s:"dim"}]},neofetch:function(){return[{t:"        .--.         juan@platform",s:"accent"},{t:"       |o_o |        OS: Linux (Arch BTW)"},{t:"       |:_/ |        Host: Lansweeper"},{t:"      //   \\ \\       Kernel: Platform-v8.x"},{t:"     (|     | )      Uptime: 8+ years"},{t:"    /'\\_   _/`\\      Packages: K8s, Terraform, Go, Python"},{t:"    \\___)=(___/      Shell: bash 5.2"},{t:"                     Terminal: this one",s:"dim"},{t:"                     Coffee: french press"}]}};function _proc(c){var p=c.split(/\s+/),cmd=p[0].toLowerCase(),a=p.slice(1),h=_cm[cmd];if(h){var o=h(a);if(o&&o.length)o.forEach(function(l){_out(l.t,l.s)})}else{_out("bash: "+cmd+": command not found","error");_out('Type "help" for available commands.',"dim")}}function _out(txt,s){var p=document.createElement("p");p.className="terminal-output";if(s==="accent")p.classList.add("accent");else if(s==="dim")p.classList.add("dim");else if(s==="error")p.classList.add("error");p.textContent=txt;if(_il&&_il.parentNode)b.insertBefore(p,_il);else b.appendChild(p)}}
