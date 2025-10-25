document.addEventListener('DOMContentLoaded', function() {
    const networkDiagram = document.getElementById('networkDiagram');
    const animateBtn = document.getElementById('animateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const nodeInfo = document.getElementById('nodeInfo');
    const nodeTitle = document.getElementById('nodeTitle');
    const nodeDescription = document.getElementById('nodeDescription');
    let animationActive = false;
    let packets = [];
    
    const nodes = [
        { 
            id: 'server', 
            type: 'server', 
            x: 50, 
            y: 50, 
            label: 'Main Server',
            description: 'The central server hosts company applications and stores all critical business data. It runs on a high-performance system with redundant storage and backup capabilities.'
        },
        { 
            id: 'router', 
            type: 'router', 
            x: 200, 
            y: 50, 
            label: 'Router',
            description: 'This router connects the internal network to the internet. It manages traffic between networks and provides Network Address Translation (NAT) functionality.'
        },
        { 
            id: 'firewall', 
            type: 'firewall', 
            x: 350, 
            y: 50, 
            label: 'Firewall',
            description: 'The firewall monitors and controls incoming and outgoing network traffic based on predetermined security rules. It protects against unauthorized access and threats.'
        },
        { 
            id: 'switch', 
            type: 'switch', 
            x: 200, 
            y: 200, 
            label: 'Network Switch',
            description: 'This central switch connects all devices in the network. It operates at gigabit speeds and includes 24 ports with PoE capability for connected devices.'
        },
        { 
            id: 'pc1', 
            type: 'pc', 
            x: 50, 
            y: 350, 
            label: 'Workstation 1',
            description: 'Standard employee workstation with business applications, connected to the network for file sharing and resource access.'
        },
        { 
            id: 'pc2', 
            type: 'pc', 
            x: 200, 
            y: 350, 
            label: 'Workstation 2',
            description: 'Standard employee workstation with business applications, connected to the network for file sharing and resource access.'
        },
        { 
            id: 'pc3', 
            type: 'pc', 
            x: 350, 
            y: 350, 
            label: 'Workstation 3',
            description: 'Standard employee workstation with business applications, connected to the network for file sharing and resource access.'
        }
    ];
    
    const connections = [
        { from: 'server', to: 'switch', label: '1 Gbps' },
        { from: 'router', to: 'switch', label: '1 Gbps' },
        { from: 'firewall', to: 'switch', label: '1 Gbps' },
        { from: 'pc1', to: 'switch', label: '100 Mbps' },
        { from: 'pc2', to: 'switch', label: '100 Mbps' },
        { from: 'pc3', to: 'switch', label: '100 Mbps' }
    ];
    
    function createNetworkDiagram() {
        networkDiagram.innerHTML = '';
        
        nodes.forEach(node => {
            const nodeElement = document.createElement('div');
            nodeElement.id = node.id;
            nodeElement.className = `node ${node.type}`;
            nodeElement.style.left = `${node.x}px`;
            nodeElement.style.top = `${node.y}px`;
            
            let iconClass = 'fas fa-';
            switch(node.type) {
                case 'server': iconClass += 'server'; break;
                case 'router': iconClass += 'router'; break;
                case 'switch': iconClass += 'network-wired'; break;
                case 'pc': iconClass += 'desktop'; break;
                case 'firewall': iconClass += 'shield-alt'; break;
            }
            
            nodeElement.innerHTML = `<i class="${iconClass}"></i> ${node.label}`;
            networkDiagram.appendChild(nodeElement);
            
            nodeElement.addEventListener('click', function() {
                nodeTitle.textContent = node.label;
                nodeDescription.textContent = node.description;
                nodeInfo.classList.add('active');
            });
        });
        
        connections.forEach(conn => {
            const fromNode = nodes.find(n => n.id === conn.from);
            const toNode = nodes.find(n => n.id === conn.to);
            
            if (fromNode && toNode) {
                const dx = toNode.x - fromNode.x;
                const dy = toNode.y - fromNode.y;
                const length = Math.sqrt(dx * dx + dy * dy);
                const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                
                const connectionLine = document.createElement('div');
                connectionLine.className = 'connection';
                connectionLine.style.width = `${length}px`;
                connectionLine.style.left = `${fromNode.x + 45}px`;
                connectionLine.style.top = `${fromNode.y + 45}px`;
                connectionLine.style.transform = `rotate(${angle}deg)`;
                networkDiagram.appendChild(connectionLine);
            
                const label = document.createElement('div');
                label.className = 'connection-label';
                label.textContent = conn.label;
                label.style.left = `${(fromNode.x + toNode.x) / 2}px`;
                label.style.top = `${(fromNode.y + toNode.y) / 2}px`;
                networkDiagram.appendChild(label);
            }
        });
    }
    
    createNetworkDiagram();
    
    animateBtn.addEventListener('click', function() {
        if (animationActive) return;
        
        resetAnimation();
        
        const animationType = document.querySelector('input[name="animationType"]:checked').value;
        
        switch(animationType) {
            case 'internet':
                animateInternetRequest();
                break;
            case 'server':
                animateServerAccess();
                break;
            case 'pcToPc':
                animatePcToPc();
                break;
        }
        
        animateBtn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Animation Running...';
        animateBtn.disabled = true;
        animationActive = true;
    });
    
    resetBtn.addEventListener('click', function() {
        resetAnimation();
        animateBtn.innerHTML = '<i class="fas fa-play-circle"></i> Start Animation';
        animateBtn.disabled = false;
        nodeInfo.classList.remove('active');
        animationActive = false;
    });
    
    function animateInternetRequest() {
        const pc1 = document.getElementById('pc1');
        const switchNode = document.getElementById('switch');
        const router = document.getElementById('router');
        
        createPacket(pc1, switchNode, '#e74c3c', 0);

        setTimeout(() => {
            createPacket(switchNode, router, '#e74c3c', 0);
        }, 1000);
        
        setTimeout(() => {
            createPacket(router, switchNode, '#3498db', 0);
        }, 2000);
        
        setTimeout(() => {
            createPacket(switchNode, pc1, '#3498db', 0);
        }, 3000);
    }
    
    function animateServerAccess() {
        const pc2 = document.getElementById('pc2');
        const switchNode = document.getElementById('switch');
        const server = document.getElementById('server');
        
        createPacket(pc2, switchNode, '#e74c3c', 0);
        
        setTimeout(() => {
            createPacket(switchNode, server, '#e74c3c', 0);
        }, 1000);
        
        setTimeout(() => {
            createPacket(server, switchNode, '#3498db', 0);
        }, 2000);
        
        setTimeout(() => {
            createPacket(switchNode, pc2, '#3498db', 0);
        }, 3000);
    }
    
    function animatePcToPc() {
        const pc1 = document.getElementById('pc1');
        const switchNode = document.getElementById('switch');
        const pc3 = document.getElementById('pc3');
        
        createPacket(pc1, switchNode, '#e74c3c', 0);
        
        setTimeout(() => {
            createPacket(switchNode, pc3, '#e74c3c', 0);
        }, 1000);
        
        setTimeout(() => {
            createPacket(pc3, switchNode, '#3498db', 0);
        }, 2000);
        
        setTimeout(() => {
            createPacket(switchNode, pc1, '#3498db', 0);
        }, 3000);
    }
    
    function createPacket(fromElement, toElement, color, delay) {
        setTimeout(() => {
            const fromRect = fromElement.getBoundingClientRect();
            const toRect = toElement.getBoundingClientRect();
            const containerRect = networkDiagram.getBoundingClientRect();
            
            const fromX = fromRect.left - containerRect.left + fromRect.width / 2;
            const fromY = fromRect.top - containerRect.top + fromRect.height / 2;
            const toX = toRect.left - containerRect.left + toRect.width / 2;
            const toY = toRect.top - containerRect.top + toRect.height / 2;
            
            const packet = document.createElement('div');
            packet.className = 'data-packet';
            packet.style.backgroundColor = color;
            packet.style.left = `${fromX - 10}px`;
            packet.style.top = `${fromY - 10}px`;
            networkDiagram.appendChild(packet);
            packets.push(packet);
            
            packet.style.transition = `all 1s linear`;
            setTimeout(() => {
                packet.style.left = `${toX - 10}px`;
                packet.style.top = `${toY - 10}px`;
            }, 50);
            
            setTimeout(() => {
                if (packet.parentNode) {
                    packet.parentNode.removeChild(packet);
                    const index = packets.indexOf(packet);
                    if (index > -1) {
                        packets.splice(index, 1);
                    }
                }
            }, 1100);
        }, delay);
    }
    
    function resetAnimation() {
        packets.forEach(packet => {
            if (packet.parentNode) {
                packet.parentNode.removeChild(packet);
            }
        });
        packets = [];
    }
    
    function adjustLayout() {
        const width = networkDiagram.offsetWidth;
        
        if (width < 500) {
            nodes[0].x = 30;  
            nodes[0].y = 40;
            nodes[1].x = width/2 - 45; 
            nodes[1].y = 40;
            nodes[2].x = width - 120; 
            nodes[2].y = 40;
            nodes[3].x = width/2 - 45; 
            nodes[3].y = 180;
            nodes[4].x = 30;  
            nodes[4].y = 320;
            nodes[5].x = width/2 - 45; 
            nodes[5].y = 320;
            nodes[6].x = width - 120;
            nodes[6].y = 320;
        } else {
            nodes[0].x = 50;
            nodes[0].y = 50;
            nodes[1].x = width/2 - 45;
            nodes[1].y = 50;
            nodes[2].x = width - 140;
            nodes[2].y = 50;
            nodes[3].x = width/2 - 45;
            nodes[3].y = 200;
            nodes[4].x = 50;
            nodes[4].y = 350;
            nodes[5].x = width/2 - 45;
            nodes[5].y = 350;
            nodes[6].x = width - 140;
            nodes[6].y = 350;
        }
        
        createNetworkDiagram();
    }
    
    window.addEventListener('resize', adjustLayout);
    
    adjustLayout();
});