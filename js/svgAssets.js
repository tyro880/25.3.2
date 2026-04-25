/**
 * SVG素材模块
 * 包含墨镜、爆炸头、汉堡等SVG素材的生成和绘制功能
 */

const SVGAssets = {
    /**
     * 生成墨镜SVG
     * @param {number} width - 宽度
     * @param {number} height - 高度
     * @returns {string} SVG字符串
     */
    getSunglassesSVG: function(width, height) {
        const eyeWidth = width * 0.4;
        const eyeHeight = height * 0.6;
        const bridgeWidth = width * 0.2;
        
        return `
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <!-- 左镜片 -->
                <rect x="${width * 0.05}" y="${height * 0.2}" width="${eyeWidth}" height="${eyeHeight}" 
                      rx="4" fill="#000000" stroke="#333333" stroke-width="2"/>
                <!-- 右镜片 -->
                <rect x="${width * 0.55}" y="${height * 0.2}" width="${eyeWidth}" height="${eyeHeight}" 
                      rx="4" fill="#000000" stroke="#333333" stroke-width="2"/>
                <!-- 鼻梁架 -->
                <rect x="${width * 0.45}" y="${height * 0.4}" width="${bridgeWidth}" height="${height * 0.1}" 
                      fill="#333333"/>
                <!-- 左镜腿 -->
                <line x1="${width * 0.05}" y1="${height * 0.3}" x2="${width * -0.1}" y2="${height * 0.1}" 
                      stroke="#333333" stroke-width="3"/>
                <!-- 右镜腿 -->
                <line x1="${width * 0.95}" y1="${height * 0.3}" x2="${width * 1.1}" y2="${height * 0.1}" 
                      stroke="#333333" stroke-width="3"/>
            </svg>
        `;
    },

    /**
     * 生成爆炸头SVG
     * @param {number} width - 宽度
     * @param {number} height - 高度
     * @returns {string} SVG字符串
     */
    getAfroSVG: function(width, height) {
        return `
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <!-- 主体圆形 -->
                <circle cx="${width/2}" cy="${height * 0.6}" r="${width * 0.4}" fill="#8B4513"/>
                
                <!-- 左侧突出 -->
                <circle cx="${width * 0.15}" cy="${height * 0.5}" r="${width * 0.25}" fill="#8B4513"/>
                
                <!-- 右侧突出 -->
                <circle cx="${width * 0.85}" cy="${height * 0.5}" r="${width * 0.25}" fill="#8B4513"/>
                
                <!-- 顶部突出 -->
                <circle cx="${width/2}" cy="${height * 0.2}" r="${width * 0.3}" fill="#8B4513"/>
                
                <!-- 顶部左侧 -->
                <circle cx="${width * 0.3}" cy="${height * 0.15}" r="${width * 0.2}" fill="#8B4513"/>
                
                <!-- 顶部右侧 -->
                <circle cx="${width * 0.7}" cy="${height * 0.15}" r="${width * 0.2}" fill="#8B4513"/>
                
                <!-- 高光效果 -->
                <circle cx="${width * 0.4}" cy="${height * 0.4}" r="${width * 0.1}" fill="rgba(255,255,255,0.2)"/>
            </svg>
        `;
    },

    /**
     * 生成汉堡SVG
     * @param {number} width - 宽度
     * @param {number} height - 高度
     * @returns {string} SVG字符串
     */
    getBurgerSVG: function(width, height) {
        const bunHeight = height * 0.25;
        const pattyHeight = height * 0.2;
        const cheeseHeight = height * 0.1;
        const lettuceHeight = height * 0.1;
        
        return `
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <!-- 顶部面包 -->
                <ellipse cx="${width/2}" cy="${bunHeight}" rx="${width * 0.45}" ry="${bunHeight * 0.8}" 
                         fill="#D2691E"/>
                <ellipse cx="${width/2}" cy="${bunHeight * 0.8}" rx="${width * 0.4}" ry="${bunHeight * 0.5}" 
                         fill="#DEB887"/>
                
                <!-- 芝麻 -->
                <ellipse cx="${width * 0.35}" cy="${bunHeight * 0.5}" rx="4" ry="2" fill="#F5F5DC"/>
                <ellipse cx="${width * 0.5}" cy="${bunHeight * 0.3}" rx="4" ry="2" fill="#F5F5DC"/>
                <ellipse cx="${width * 0.65}" cy="${bunHeight * 0.5}" rx="4" ry="2" fill="#F5F5DC"/>
                <ellipse cx="${width * 0.42}" cy="${bunHeight * 0.6}" rx="4" ry="2" fill="#F5F5DC"/>
                <ellipse cx="${width * 0.58}" cy="${bunHeight * 0.6}" rx="4" ry="2" fill="#F5F5DC"/>
                
                <!-- 生菜 -->
                <path d="M${width * 0.05} ${bunHeight * 2} Q${width * 0.15} ${bunHeight * 2 + lettuceHeight} ${width * 0.25} ${bunHeight * 2} Q${width * 0.35} ${bunHeight * 2 + lettuceHeight} ${width * 0.45} ${bunHeight * 2} Q${width * 0.55} ${bunHeight * 2 + lettuceHeight} ${width * 0.65} ${bunHeight * 2} Q${width * 0.75} ${bunHeight * 2 + lettuceHeight} ${width * 0.85} ${bunHeight * 2} Q${width * 0.95} ${bunHeight * 2 + lettuceHeight} ${width * 0.95} ${bunHeight * 2}" 
                      fill="#228B22" stroke="#006400" stroke-width="1"/>
                
                <!-- 肉饼 -->
                <rect x="${width * 0.05}" y="${bunHeight * 2 + lettuceHeight}" width="${width * 0.9}" height="${pattyHeight}" 
                      rx="4" fill="#8B0000"/>
                
                <!-- 芝士 -->
                <rect x="${width * 0.03}" y="${bunHeight * 2 + lettuceHeight + pattyHeight}" width="${width * 0.94}" height="${cheeseHeight}" 
                      fill="#FFD700"/>
                
                <!-- 底部面包 -->
                <ellipse cx="${width/2}" cy="${height - bunHeight * 0.5}" rx="${width * 0.45}" ry="${bunHeight * 0.6}" 
                         fill="#D2691E"/>
                <rect x="${width * 0.05}" y="${height - bunHeight}" width="${width * 0.9}" height="${bunHeight}" 
                      fill="#DEB887"/>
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
    preloadAssets: async function(size = 100) {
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