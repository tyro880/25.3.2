/**
 * SVG素材模块
 * 包含墨镜、爆炸头、汉堡等SVG素材的生成和绘制功能
 * 增强版：添加反光渐变、阴影、层次感和卷曲细节
 */

const SVGAssets = {
    /**
     * 生成墨镜SVG - 增强版
     * 添加镜片反光渐变效果
     * @param {number} width - 宽度
     * @param {number} height - 高度
     * @returns {string} SVG字符串
     */
    getSunglassesSVG: function(width, height) {
        const eyeWidth = width * 0.4;
        const eyeHeight = height * 0.6;
        const bridgeWidth = width * 0.2;
        const lensX1 = width * 0.05;
        const lensX2 = width * 0.55;
        const lensY = height * 0.2;
        
        return `
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <defs>
                    <!-- 镜片渐变 - 深色到透明反光 -->
                    <linearGradient id="lensGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:0.95" />
                        <stop offset="30%" style="stop-color:#16213e;stop-opacity:0.9" />
                        <stop offset="70%" style="stop-color:#0f0f1a;stop-opacity:0.95" />
                        <stop offset="100%" style="stop-color:#000000;stop-opacity:1" />
                    </linearGradient>
                    
                    <!-- 反光高光渐变 - 斜向 -->
                    <linearGradient id="reflectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.4" />
                        <stop offset="50%" style="stop-color:#ffffff;stop-opacity:0.1" />
                        <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0" />
                    </linearGradient>
                    
                    <!-- 边框渐变 - 金属质感 -->
                    <linearGradient id="frameGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style="stop-color:#4a4a4a" />
                        <stop offset="50%" style="stop-color:#2a2a2a" />
                        <stop offset="100%" style="stop-color:#1a1a1a" />
                    </linearGradient>
                    
                    <!-- 金属高光 -->
                    <linearGradient id="metalHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style="stop-color:#8a8a8a" />
                        <stop offset="50%" style="stop-color:#5a5a5a" />
                        <stop offset="100%" style="stop-color:#3a3a3a" />
                    </linearGradient>
                    
                    <!-- 阴影滤镜 -->
                    <filter id="sunglassShadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000000" flood-opacity="0.3"/>
                    </filter>
                </defs>
                
                <!-- 左镜片阴影 -->
                <rect x="${lensX1 + 2}" y="${lensY + 2}" width="${eyeWidth}" height="${eyeHeight}" 
                      rx="4" fill="#000000" opacity="0.3"/>
                
                <!-- 右镜片阴影 -->
                <rect x="${lensX2 + 2}" y="${lensY + 2}" width="${eyeWidth}" height="${eyeHeight}" 
                      rx="4" fill="#000000" opacity="0.3"/>
                
                <!-- 左镜片 -->
                <rect x="${lensX1}" y="${lensY}" width="${eyeWidth}" height="${eyeHeight}" 
                      rx="4" fill="url(#lensGradient)" stroke="url(#frameGradient)" stroke-width="2.5"
                      filter="url(#sunglassShadow)"/>
                
                <!-- 右镜片 -->
                <rect x="${lensX2}" y="${lensY}" width="${eyeWidth}" height="${eyeHeight}" 
                      rx="4" fill="url(#lensGradient)" stroke="url(#frameGradient)" stroke-width="2.5"
                      filter="url(#sunglassShadow)"/>
                
                <!-- 左镜片反光高光 - 斜向 -->
                <path d="M${lensX1 + eyeWidth * 0.1} ${lensY + eyeHeight * 0.1} 
                         L${lensX1 + eyeWidth * 0.4} ${lensY + eyeHeight * 0.1} 
                         L${lensX1 + eyeWidth * 0.1} ${lensY + eyeHeight * 0.4} Z"
                      fill="url(#reflectionGradient)"/>
                
                <!-- 右镜片反光高光 - 斜向 -->
                <path d="M${lensX2 + eyeWidth * 0.1} ${lensY + eyeHeight * 0.1} 
                         L${lensX2 + eyeWidth * 0.4} ${lensY + eyeHeight * 0.1} 
                         L${lensX2 + eyeWidth * 0.1} ${lensY + eyeHeight * 0.4} Z"
                      fill="url(#reflectionGradient)"/>
                
                <!-- 左镜片高光边缘 -->
                <path d="M${lensX1 + 2} ${lensY + 2} 
                         Q${lensX1 + eyeWidth/2} ${lensY + 1} ${lensX1 + eyeWidth - 2} ${lensY + 2}"
                      stroke="rgba(255,255,255,0.2)" stroke-width="1.5" fill="none"/>
                
                <!-- 右镜片高光边缘 -->
                <path d="M${lensX2 + 2} ${lensY + 2} 
                         Q${lensX2 + eyeWidth/2} ${lensY + 1} ${lensX2 + eyeWidth - 2} ${lensY + 2}"
                      stroke="rgba(255,255,255,0.2)" stroke-width="1.5" fill="none"/>
                
                <!-- 鼻梁架 - 金属质感 -->
                <rect x="${width * 0.45}" y="${height * 0.4}" width="${bridgeWidth}" height="${height * 0.12}" 
                      fill="url(#metalHighlight)" rx="2"/>
                
                <!-- 鼻梁架高光 -->
                <rect x="${width * 0.45}" y="${height * 0.4}" width="${bridgeWidth}" height="${height * 0.04}" 
                      fill="rgba(255,255,255,0.3)" rx="1"/>
                
                <!-- 左镜腿 - 有弧度的 -->
                <path d="M${lensX1} ${lensY + eyeHeight * 0.3} 
                         Q${lensX1 - width * 0.15} ${lensY + eyeHeight * 0.1} ${lensX1 - width * 0.2} ${lensY - eyeHeight * 0.1}"
                      stroke="url(#metalHighlight)" stroke-width="4" fill="none" stroke-linecap="round"/>
                
                <!-- 右镜腿 - 有弧度的 -->
                <path d="M${lensX2 + eyeWidth} ${lensY + eyeHeight * 0.3} 
                         Q${lensX2 + eyeWidth + width * 0.15} ${lensY + eyeHeight * 0.1} ${lensX2 + eyeWidth + width * 0.2} ${lensY - eyeHeight * 0.1}"
                      stroke="url(#metalHighlight)" stroke-width="4" fill="none" stroke-linecap="round"/>
                
                <!-- 左镜腿高光 -->
                <path d="M${lensX1} ${lensY + eyeHeight * 0.25} 
                         Q${lensX1 - width * 0.1} ${lensY + eyeHeight * 0.1} ${lensX1 - width * 0.15} ${lensY}"
                      stroke="rgba(255,255,255,0.3)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
                
                <!-- 右镜腿高光 -->
                <path d="M${lensX2 + eyeWidth} ${lensY + eyeHeight * 0.25} 
                         Q${lensX2 + eyeWidth + width * 0.1} ${lensY + eyeHeight * 0.1} ${lensX2 + eyeWidth + width * 0.15} ${lensY}"
                      stroke="rgba(255,255,255,0.3)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            </svg>
        `;
    },

    /**
     * 生成爆炸头SVG - 增强版
     * 添加蓬松卷曲细节、层次感和光泽
     * @param {number} width - 宽度
     * @param {number} height - 高度
     * @returns {string} SVG字符串
     */
    getAfroSVG: function(width, height) {
        const centerX = width / 2;
        const centerY = height * 0.6;
        
        return `
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <defs>
                    <!-- 头发渐变 - 深棕色到浅棕色 -->
                    <radialGradient id="hairGradient" cx="40%" cy="30%" r="60%">
                        <stop offset="0%" style="stop-color:#8B4513;stop-opacity:1" />
                        <stop offset="40%" style="stop-color:#6B3410;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#4A2308;stop-opacity:1" />
                    </radialGradient>
                    
                    <!-- 高光渐变 -->
                    <radialGradient id="hairHighlight" cx="30%" cy="20%" r="50%">
                        <stop offset="0%" style="stop-color:#CD853F;stop-opacity:0.6" />
                        <stop offset="100%" style="stop-color:#CD853F;stop-opacity:0" />
                    </radialGradient>
                    
                    <!-- 卷曲纹理渐变 -->
                    <linearGradient id="curlGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style="stop-color:#5A2D0A;stop-opacity:0.8" />
                        <stop offset="50%" style="stop-color:#3D1F07;stop-opacity:0.9" />
                        <stop offset="100%" style="stop-color:#5A2D0A;stop-opacity:0.8" />
                    </linearGradient>
                    
                    <!-- 阴影滤镜 -->
                    <filter id="afroShadow" x="-10%" y="-10%" width="120%" height="120%">
                        <feDropShadow dx="2" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="0.4"/>
                    </filter>
                </defs>
                
                <!-- 底层阴影 -->
                <ellipse cx="${centerX}" cy="${centerY + height * 0.05}" rx="${width * 0.42}" ry="${height * 0.38}" 
                         fill="#2D1506" opacity="0.5"/>
                
                <!-- 主体圆形 -->
                <circle cx="${centerX}" cy="${centerY}" r="${width * 0.4}" 
                        fill="url(#hairGradient)" filter="url(#afroShadow)"/>
                
                <!-- 左侧突出 -->
                <circle cx="${width * 0.12}" cy="${height * 0.48}" r="${width * 0.28}" 
                        fill="url(#hairGradient)"/>
                
                <!-- 右侧突出 -->
                <circle cx="${width * 0.88}" cy="${height * 0.48}" r="${width * 0.28}" 
                        fill="url(#hairGradient)"/>
                
                <!-- 顶部突出 -->
                <circle cx="${centerX}" cy="${height * 0.15}" r="${width * 0.32}" 
                        fill="url(#hairGradient)"/>
                
                <!-- 顶部左侧 -->
                <circle cx="${width * 0.25}" cy="${height * 0.12}" r="${width * 0.22}" 
                        fill="url(#hairGradient)"/>
                
                <!-- 顶部右侧 -->
                <circle cx="${width * 0.75}" cy="${height * 0.12}" r="${width * 0.22}" 
                        fill="url(#hairGradient)"/>
                
                <!-- 左下方 -->
                <circle cx="${width * 0.18}" cy="${height * 0.7}" r="${width * 0.18}" 
                        fill="url(#hairGradient)"/>
                
                <!-- 右下方 -->
                <circle cx="${width * 0.82}" cy="${height * 0.7}" r="${width * 0.18}" 
                        fill="url(#hairGradient)"/>
                
                <!-- 高光层 -->
                <ellipse cx="${width * 0.35}" cy="${height * 0.25}" rx="${width * 0.25}" ry="${height * 0.2}" 
                         fill="url(#hairHighlight)"/>
                
                <!-- 卷曲细节 - 使用多个弧形路径模拟卷发 -->
                
                <!-- 顶部卷曲 -->
                <path d="M${centerX - width * 0.15} ${height * 0.08} 
                         Q${centerX - width * 0.08} ${height * 0.02} ${centerX} ${height * 0.08}
                         Q${centerX + width * 0.08} ${height * 0.02} ${centerX + width * 0.15} ${height * 0.08}"
                      stroke="#3D1F07" stroke-width="2" fill="none" opacity="0.6"/>
                
                <!-- 左侧卷曲 -->
                <path d="M${width * 0.05} ${height * 0.35} 
                         Q${width * 0.02} ${height * 0.45} ${width * 0.08} ${height * 0.5}
                         Q${width * 0.02} ${height * 0.55} ${width * 0.06} ${height * 0.65}"
                      stroke="#3D1F07" stroke-width="2" fill="none" opacity="0.6"/>
                
                <path d="M${width * 0.1} ${height * 0.25} 
                         Q${width * 0.05} ${height * 0.35} ${width * 0.12} ${height * 0.4}
                         Q${width * 0.06} ${height * 0.45} ${width * 0.1} ${height * 0.55}"
                      stroke="#3D1F07" stroke-width="1.5" fill="none" opacity="0.5"/>
                
                <!-- 右侧卷曲 -->
                <path d="M${width * 0.95} ${height * 0.35} 
                         Q${width * 0.98} ${height * 0.45} ${width * 0.92} ${height * 0.5}
                         Q${width * 0.98} ${height * 0.55} ${width * 0.94} ${height * 0.65}"
                      stroke="#3D1F07" stroke-width="2" fill="none" opacity="0.6"/>
                
                <path d="M${width * 0.9} ${height * 0.25} 
                         Q${width * 0.95} ${height * 0.35} ${width * 0.88} ${height * 0.4}
                         Q${width * 0.94} ${height * 0.45} ${width * 0.9} ${height * 0.55}"
                      stroke="#3D1F07" stroke-width="1.5" fill="none" opacity="0.5"/>
                
                <!-- 内部纹理细节 -->
                <ellipse cx="${centerX - width * 0.1}" cy="${height * 0.35}" rx="${width * 0.06}" ry="${height * 0.04}" 
                         fill="#3D1F07" opacity="0.3"/>
                <ellipse cx="${centerX + width * 0.15}" cy="${height * 0.4}" rx="${width * 0.05}" ry="${height * 0.03}" 
                         fill="#3D1F07" opacity="0.3"/>
                <ellipse cx="${centerX - width * 0.2}" cy="${height * 0.5}" rx="${width * 0.04}" ry="${height * 0.025}" 
                         fill="#3D1F07" opacity="0.25"/>
                <ellipse cx="${centerX + width * 0.05}" cy="${height * 0.55}" rx="${width * 0.05}" ry="${height * 0.03}" 
                         fill="#3D1F07" opacity="0.25"/>
                
                <!-- 额外的发丝感细节 -->
                <circle cx="${width * 0.3}" cy="${height * 0.08}" r="${width * 0.04}" fill="#5A2D0A" opacity="0.7"/>
                <circle cx="${width * 0.7}" cy="${height * 0.06}" r="${width * 0.035}" fill="#5A2D0A" opacity="0.7"/>
                <circle cx="${width * 0.5}" cy="${height * 0.03}" r="${width * 0.03}" fill="#5A2D0A" opacity="0.6"/>
            </svg>
        `;
    },

    /**
     * 生成汉堡SVG - 增强版
     * 添加阴影、层次感和细节
     * @param {number} width - 宽度
     * @param {number} height - 高度
     * @returns {string} SVG字符串
     */
    getBurgerSVG: function(width, height) {
        const bunHeight = height * 0.25;
        const pattyHeight = height * 0.2;
        const cheeseHeight = height * 0.1;
        const lettuceHeight = height * 0.12;
        
        return `
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <defs>
                    <!-- 顶部面包渐变 -->
                    <radialGradient id="topBunGradient" cx="50%" cy="30%" r="60%">
                        <stop offset="0%" style="stop-color:#DEB887;stop-opacity:1" />
                        <stop offset="60%" style="stop-color:#D2691E;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#8B4513;stop-opacity:1" />
                    </radialGradient>
                    
                    <!-- 底部面包渐变 -->
                    <linearGradient id="bottomBunGradient" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" style="stop-color:#DEB887" />
                        <stop offset="50%" style="stop-color:#D2B48C" />
                        <stop offset="100%" style="stop-color:#CD853F" />
                    </linearGradient>
                    
                    <!-- 肉饼渐变 -->
                    <linearGradient id="pattyGradient" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" style="stop-color:#8B0000" />
                        <stop offset="30%" style="stop-color:#A52A2A" />
                        <stop offset="70%" style="stop-color:#5C0000" />
                        <stop offset="100%" style="stop-color:#3D0000" />
                    </linearGradient>
                    
                    <!-- 芝士渐变 -->
                    <linearGradient id="cheeseGradient" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" style="stop-color:#FFD700" />
                        <stop offset="50%" style="stop-color:#FFA500" />
                        <stop offset="100%" style="stop-color:#FF8C00" />
                    </linearGradient>
                    
                    <!-- 生菜渐变 -->
                    <linearGradient id="lettuceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style="stop-color:#32CD32" />
                        <stop offset="50%" style="stop-color:#228B22" />
                        <stop offset="100%" style="stop-color:#006400" />
                    </linearGradient>
                    
                    <!-- 芝麻渐变 -->
                    <radialGradient id="sesameGradient" cx="30%" cy="30%" r="70%">
                        <stop offset="0%" style="stop-color:#FFFACD" />
                        <stop offset="100%" style="stop-color:#F5DEB3" />
                    </radialGradient>
                    
                    <!-- 阴影滤镜 -->
                    <filter id="burgerShadow" x="-10%" y="-10%" width="120%" height="120%">
                        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000000" flood-opacity="0.3"/>
                    </filter>
                    
                    <!-- 内阴影效果 -->
                    <filter id="innerShadow">
                        <feOffset dx="0" dy="1"/>
                        <feGaussianBlur stdDeviation="1" result="offset-blur"/>
                        <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse"/>
                        <feFlood flood-color="#000000" flood-opacity="0.2" result="color"/>
                        <feComposite operator="in" in="color" in2="inverse" result="shadow"/>
                        <feComposite operator="over" in="shadow" in2="SourceGraphic"/>
                    </filter>
                    
                    <!-- 光泽效果 -->
                    <radialGradient id="glossGradient" cx="30%" cy="20%" r="50%">
                        <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.4" />
                        <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0" />
                    </radialGradient>
                </defs>
                
                <!-- 整体阴影 -->
                <ellipse cx="${width/2}" cy="${height - 5}" rx="${width * 0.4}" ry="${height * 0.06}" 
                         fill="#000000" opacity="0.3"/>
                
                <!-- 底部面包 -->
                <ellipse cx="${width/2}" cy="${height - bunHeight * 0.5}" rx="${width * 0.45}" ry="${bunHeight * 0.6}" 
                         fill="url(#bottomBunGradient)" filter="url(#burgerShadow)"/>
                <rect x="${width * 0.05}" y="${height - bunHeight}" width="${width * 0.9}" height="${bunHeight}" 
                      fill="url(#bottomBunGradient)"/>
                
                <!-- 底部面包纹理 -->
                <ellipse cx="${width * 0.3}" cy="${height - bunHeight * 0.3}" rx="${width * 0.05}" ry="${height * 0.02}" 
                         fill="#CD853F" opacity="0.4"/>
                <ellipse cx="${width * 0.5}" cy="${height - bunHeight * 0.4}" rx="${width * 0.06}" ry="${height * 0.025}" 
                         fill="#CD853F" opacity="0.4"/>
                <ellipse cx="${width * 0.7}" cy="${height - bunHeight * 0.3}" rx="${width * 0.05}" ry="${height * 0.02}" 
                         fill="#CD853F" opacity="0.4"/>
                
                <!-- 芝士层（在肉饼下面） -->
                <rect x="${width * 0.03}" y="${height - bunHeight - cheeseHeight}" width="${width * 0.94}" height="${cheeseHeight}" 
                      fill="url(#cheeseGradient)" rx="2"/>
                
                <!-- 芝士滴落效果 -->
                <path d="M${width * 0.2} ${height - bunHeight} 
                         Q${width * 0.22} ${height - bunHeight + cheeseHeight * 0.5} ${width * 0.25} ${height - bunHeight}"
                      fill="url(#cheeseGradient)"/>
                <path d="M${width * 0.55} ${height - bunHeight} 
                         Q${width * 0.58} ${height - bunHeight + cheeseHeight * 0.6} ${width * 0.62} ${height - bunHeight}"
                      fill="url(#cheeseGradient)"/>
                <path d="M${width * 0.8} ${height - bunHeight} 
                         Q${width * 0.82} ${height - bunHeight + cheeseHeight * 0.4} ${width * 0.85} ${height - bunHeight}"
                      fill="url(#cheeseGradient)"/>
                
                <!-- 肉饼 -->
                <rect x="${width * 0.05}" y="${height - bunHeight - cheeseHeight - pattyHeight}" width="${width * 0.9}" height="${pattyHeight}" 
                      rx="4" fill="url(#pattyGradient)" filter="url(#innerShadow)"/>
                
                <!-- 肉饼纹理（烤痕） -->
                <line x1="${width * 0.1}" y1="${height - bunHeight - cheeseHeight - pattyHeight * 0.3}" 
                      x2="${width * 0.9}" y2="${height - bunHeight - cheeseHeight - pattyHeight * 0.3}"
                      stroke="#3D0000" stroke-width="2" opacity="0.5"/>
                <line x1="${width * 0.08}" y1="${height - bunHeight - cheeseHeight - pattyHeight * 0.6}" 
                      x2="${width * 0.88}" y2="${height - bunHeight - cheeseHeight - pattyHeight * 0.6}"
                      stroke="#3D0000" stroke-width="2" opacity="0.4"/>
                
                <!-- 生菜层 -->
                <path d="M${width * 0.05} ${bunHeight * 2} 
                         Q${width * 0.15} ${bunHeight * 2 + lettuceHeight * 0.8} ${width * 0.25} ${bunHeight * 2}
                         Q${width * 0.35} ${bunHeight * 2 + lettuceHeight} ${width * 0.45} ${bunHeight * 2}
                         Q${width * 0.55} ${bunHeight * 2 + lettuceHeight * 0.9} ${width * 0.65} ${bunHeight * 2}
                         Q${width * 0.75} ${bunHeight * 2 + lettuceHeight} ${width * 0.85} ${bunHeight * 2}
                         Q${width * 0.95} ${bunHeight * 2 + lettuceHeight * 0.7} ${width * 0.95} ${bunHeight * 2}"
                      fill="url(#lettuceGradient)" stroke="#006400" stroke-width="1"/>
                
                <!-- 生菜纹理 -->
                <path d="M${width * 0.2} ${bunHeight * 2 + lettuceHeight * 0.3} 
                         Q${width * 0.22} ${bunHeight * 2 + lettuceHeight * 0.5} ${width * 0.25} ${bunHeight * 2 + lettuceHeight * 0.3}"
                      stroke="#006400" stroke-width="1" fill="none" opacity="0.5"/>
                <path d="M${width * 0.5} ${bunHeight * 2 + lettuceHeight * 0.4} 
                         Q${width * 0.52} ${bunHeight * 2 + lettuceHeight * 0.6} ${width * 0.55} ${bunHeight * 2 + lettuceHeight * 0.4}"
                      stroke="#006400" stroke-width="1" fill="none" opacity="0.5"/>
                <path d="M${width * 0.75} ${bunHeight * 2 + lettuceHeight * 0.35} 
                         Q${width * 0.78} ${bunHeight * 2 + lettuceHeight * 0.55} ${width * 0.8} ${bunHeight * 2 + lettuceHeight * 0.35}"
                      stroke="#006400" stroke-width="1" fill="none" opacity="0.5"/>
                
                <!-- 顶部面包 -->
                <ellipse cx="${width/2}" cy="${bunHeight}" rx="${width * 0.45}" ry="${bunHeight * 0.8}" 
                         fill="url(#topBunGradient)" filter="url(#burgerShadow)"/>
                <ellipse cx="${width/2}" cy="${bunHeight * 0.85}" rx="${width * 0.4}" ry="${bunHeight * 0.5}" 
                         fill="url(#glossGradient)" opacity="0.3"/>
                
                <!-- 顶部面包光泽 -->
                <ellipse cx="${width * 0.4}" cy="${bunHeight * 0.6}" rx="${width * 0.15}" ry="${bunHeight * 0.3}" 
                         fill="url(#glossGradient)" opacity="0.4"/>
                
                <!-- 芝麻 - 随机分布 -->
                <ellipse cx="${width * 0.35}" cy="${bunHeight * 0.5}" rx="5" ry="3" 
                         fill="url(#sesameGradient)" transform="rotate(-15 ${width * 0.35} ${bunHeight * 0.5})"/>
                <ellipse cx="${width * 0.5}" cy="${bunHeight * 0.3}" rx="5" ry="3" 
                         fill="url(#sesameGradient)" transform="rotate(10 ${width * 0.5} ${bunHeight * 0.3})"/>
                <ellipse cx="${width * 0.65}" cy="${bunHeight * 0.5}" rx="5" ry="3" 
                         fill="url(#sesameGradient)" transform="rotate(-5 ${width * 0.65} ${bunHeight * 0.5})"/>
                <ellipse cx="${width * 0.42}" cy="${bunHeight * 0.65}" rx="4" ry="2.5" 
                         fill="url(#sesameGradient)" transform="rotate(20 ${width * 0.42} ${bunHeight * 0.65})"/>
                <ellipse cx="${width * 0.58}" cy="${bunHeight * 0.65}" rx="4" ry="2.5" 
                         fill="url(#sesameGradient)" transform="rotate(-20 ${width * 0.58} ${bunHeight * 0.65})"/>
                <ellipse cx="${width * 0.28}" cy="${bunHeight * 0.45}" rx="4" ry="2.5" 
                         fill="url(#sesameGradient)" transform="rotate(30 ${width * 0.28} ${bunHeight * 0.45})"/>
                <ellipse cx="${width * 0.72}" cy="${bunHeight * 0.4}" rx="4" ry="2.5" 
                         fill="url(#sesameGradient)" transform="rotate(-25 ${width * 0.72} ${bunHeight * 0.4})"/>
            </svg>
        `;
    },

    /**
     * 将SVG字符串转换为Image对象
     * @param {string} svgString - SVG字符串
     * @returns {Promise<HTMLImageElement>} 加载完成的Image对象
     */
    svgToImage: function(svgString) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(svgBlob);
            
            img.onload = function() {
                URL.revokeObjectURL(url);
                resolve(img);
            };
            
            img.onerror = function() {
                URL.revokeObjectURL(url);
                reject(new Error('SVG加载失败'));
            };
            
            img.src = url;
        });
    },

    /**
     * 预加载所有素材图片
     * @param {number} size - 素材基础尺寸
     * @returns {Promise<Object>} 包含所有素材的对象
     */
    preloadAssets: async function(size = 200) {
        const sunglassesSVG = this.getSunglassesSVG(size, size * 0.5);
        const afroSVG = this.getAfroSVG(size, size);
        const burgerSVG = this.getBurgerSVG(size * 0.8, size * 0.6);
        
        const [sunglasses, afro, burger] = await Promise.all([
            this.svgToImage(sunglassesSVG),
            this.svgToImage(afroSVG),
            this.svgToImage(burgerSVG)
        ]);
        
        return {
            sunglasses,
            afro,
            burger
        };
    }
};

// 导出模块（如果在浏览器环境中，挂载到window对象）
if (typeof window !== 'undefined') {
    window.SVGAssets = SVGAssets;
}