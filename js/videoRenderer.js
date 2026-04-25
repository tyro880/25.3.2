/**
 * 视频绘制和效果叠加模块
 * 负责在视频帧上绘制人脸框、表情文字和SVG效果
 */

const VideoRenderer = {
    // 画布元素
    canvas: null,
    video: null,
    ctx: null,
    
    // 素材图片
    assets: null,
    
    // 显示尺寸
    displayWidth: 0,
    displayHeight: 0,
    
    // 表情颜色映射
    expressionColors: {
        happy: '#e74c3c',
        surprised: '#9b59b6',
        neutral: '#3498db',
        sad: '#34495e',
        angry: '#c0392b',
        fearful: '#8e44ad',
        disgusted: '#27ae60'
    },

    /**
     * 初始化渲染器
     * @param {HTMLVideoElement} videoElement - 视频元素
     * @param {HTMLCanvasElement} canvasElement - 画布元素
     * @param {Object} assets - 素材图片对象
     */
    init: function(videoElement, canvasElement, assets) {
        this.video = videoElement;
        this.canvas = canvasElement;
        this.ctx = canvasElement.getContext('2d');
        this.assets = assets;
        
        // 设置画布尺寸
        this.resizeCanvas();
        
        // 监听窗口大小变化
        window.addEventListener('resize', () => this.resizeCanvas());
    },

    /**
     * 调整画布尺寸以匹配视频显示尺寸
     */
    resizeCanvas: function() {
        if (!this.video || !this.canvas) return;
        
        // 获取视频在页面上的实际显示尺寸
        const rect = this.video.getBoundingClientRect();
        this.displayWidth = rect.width;
        this.displayHeight = rect.height;
        
        // 设置画布的实际像素尺寸（考虑设备像素比）
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = this.displayWidth * dpr;
        this.canvas.height = this.displayHeight * dpr;
        
        // 缩放上下文以匹配显示尺寸
        this.ctx.scale(dpr, dpr);
    },

    /**
     * 清除画布
     */
    clear: function() {
        if (!this.ctx) return;
        this.ctx.clearRect(0, 0, this.displayWidth, this.displayHeight);
    },

    /**
     * 绘制人脸框
     * @param {Object} detection - 检测结果
     * @param {string} color - 边框颜色
     */
    drawFaceBox: function(detection, color = '#e74c3c') {
        if (!detection || !this.ctx) return;
        
        // 获取视频实际尺寸和显示尺寸的比例
        const videoWidth = this.video.videoWidth;
        const videoHeight = this.video.videoHeight;
        const scaleX = this.displayWidth / videoWidth;
        const scaleY = this.displayHeight / videoHeight;
        
        const box = detection.box;
        const x = box.x * scaleX;
        const y = box.y * scaleY;
        const width = box.width * scaleX;
        const height = box.height * scaleY;
        
        // 绘制边框
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(x, y, width, height);
        
        // 绘制角落装饰
        this.drawCornerDecorations(x, y, width, height, color);
    },

    /**
     * 绘制角落装饰线
     * @param {number} x - X坐标
     * @param {number} y - Y坐标
     * @param {number} width - 宽度
     * @param {number} height - 高度
     * @param {string} color - 颜色
     */
    drawCornerDecorations: function(x, y, width, height, color) {
        const cornerLength = 20;
        const lineWidth = 4;
        
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = lineWidth;
        
        // 左上角
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + cornerLength);
        this.ctx.lineTo(x, y);
        this.ctx.lineTo(x + cornerLength, y);
        this.ctx.stroke();
        
        // 右上角
        this.ctx.beginPath();
        this.ctx.moveTo(x + width - cornerLength, y);
        this.ctx.lineTo(x + width, y);
        this.ctx.lineTo(x + width, y + cornerLength);
        this.ctx.stroke();
        
        // 左下角
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + height - cornerLength);
        this.ctx.lineTo(x, y + height);
        this.ctx.lineTo(x + cornerLength, y + height);
        this.ctx.stroke();
        
        // 右下角
        this.ctx.beginPath();
        this.ctx.moveTo(x + width - cornerLength, y + height);
        this.ctx.lineTo(x + width, y + height);
        this.ctx.lineTo(x + width, y + height - cornerLength);
        this.ctx.stroke();
    },

    /**
     * 绘制人脸特征点
     * @param {Object} landmarks - 特征点
     * @param {string} color - 点的颜色
     */
    drawLandmarks: function(landmarks, color = '#3498db') {
        if (!landmarks || !landmarks.positions || !this.ctx) return;
        
        // 获取比例
        const videoWidth = this.video.videoWidth;
        const videoHeight = this.video.videoHeight;
        const scaleX = this.displayWidth / videoWidth;
        const scaleY = this.displayHeight / videoHeight;
        
        this.ctx.fillStyle = color;
        
        // 绘制每个特征点
        landmarks.positions.forEach(point => {
            const x = point.x * scaleX;
            const y = point.y * scaleY;
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, 2, 0, Math.PI * 2);
            this.ctx.fill();
        });
    },

    /**
     * 绘制墨镜效果
     * @param {Object} eyesPosition - 眼睛位置信息
     */
    drawSunglasses: function(eyesPosition) {
        if (!eyesPosition || !this.assets || !this.assets.sunglasses || !this.ctx) return;
        
        // 获取比例
        const videoWidth = this.video.videoWidth;
        const videoHeight = this.video.videoHeight;
        const scaleX = this.displayWidth / videoWidth;
        const scaleY = this.displayHeight / videoHeight;
        
        const centerX = eyesPosition.centerX * scaleX;
        const centerY = eyesPosition.centerY * scaleY;
        const width = eyesPosition.width * scaleX;
        const height = eyesPosition.height * scaleY;
        
        // 计算绘制位置（居中）
        const x = centerX - width / 2;
        const y = centerY - height / 2;
        
        // 绘制墨镜
        this.ctx.drawImage(
            this.assets.sunglasses,
            x,
            y,
            width,
            height
        );
    },

    /**
     * 绘制爆炸头效果
     * @param {Object} headPosition - 头部位置信息
     */
    drawAfro: function(headPosition) {
        if (!headPosition || !this.assets || !this.assets.afro || !this.ctx) return;
        
        // 获取比例
        const videoWidth = this.video.videoWidth;
        const videoHeight = this.video.videoHeight;
        const scaleX = this.displayWidth / videoWidth;
        const scaleY = this.displayHeight / videoHeight;
        
        const centerX = headPosition.centerX * scaleX;
        const centerY = headPosition.centerY * scaleY;
        const width = headPosition.width * scaleX;
        const height = headPosition.height * scaleY;
        
        // 计算绘制位置（居中）
        const x = centerX - width / 2;
        const y = centerY - height / 2;
        
        // 绘制爆炸头
        this.ctx.drawImage(
            this.assets.afro,
            x,
            y,
            width,
            height
        );
    },

    /**
     * 绘制汉堡效果
     * @param {Object} mouthPosition - 嘴巴位置信息
     */
    drawBurger: function(mouthPosition) {
        if (!mouthPosition || !this.assets || !this.assets.burger || !this.ctx) return;
        
        // 获取比例
        const videoWidth = this.video.videoWidth;
        const videoHeight = this.video.videoHeight;
        const scaleX = this.displayWidth / videoWidth;
        const scaleY = this.displayHeight / videoHeight;
        
        // 汉堡尺寸：比嘴巴稍大
        const width = mouthPosition.width * scaleX * 1.5;
        const height = width * 0.75; // 保持汉堡的宽高比
        
        // 位置：嘴巴中心
        const centerX = mouthPosition.centerX * scaleX;
        const centerY = mouthPosition.centerY * scaleY;
        
        const x = centerX - width / 2;
        const y = centerY - height / 2;
        
        // 绘制汉堡
        this.ctx.drawImage(
            this.assets.burger,
            x,
            y,
            width,
            height
        );
    },

    /**
     * 根据检测结果绘制所有效果
     * @param {Object} detection - 检测结果
     * @param {string} dominantExpression - 主要表情
     * @param {boolean} isMouthOpen - 是否张嘴
     * @param {boolean} isSmiling - 是否在笑
     */
    drawEffects: function(detection, dominantExpression, isMouthOpen, isSmiling) {
        if (!detection || !this.ctx) return;
        
        const landmarks = detection.landmarks;
        if (!landmarks) return;
        
        // 绘制人脸框
        this.drawFaceBox(detection, this.expressionColors[dominantExpression] || '#e74c3c');
        
        // 可选：绘制特征点（调试用）
        // this.drawLandmarks(landmarks, '#3498db');
        
        // 根据表情和状态绘制不同效果
        const FaceDetection = window.FaceDetection;
        if (!FaceDetection) return;
        
        // 优先级：张嘴 > 惊讶 > 笑 > 其他
        if (isMouthOpen) {
            // 张嘴时绘制汉堡
            const mouthPosition = FaceDetection.getMouthPosition(landmarks);
            if (mouthPosition) {
                this.drawBurger(mouthPosition);
            }
        } else if (dominantExpression === 'surprised') {
            // 惊讶时绘制爆炸头
            const headPosition = FaceDetection.getHeadTopPosition(detection.detection, landmarks);
            if (headPosition) {
                this.drawAfro(headPosition);
            }
        } else if (isSmiling || dominantExpression === 'happy') {
            // 笑的时候绘制墨镜
            const eyesPosition = FaceDetection.getEyesPosition(landmarks);
            if (eyesPosition) {
                this.drawSunglasses(eyesPosition);
            }
        }
    },

    /**
     * 更新表情显示文本
     * @param {string} expression - 表情名称
     * @param {string} chineseName - 中文名称
     */
    updateExpressionDisplay: function(expression, chineseName) {
        const expressionText = document.getElementById('expressionText');
        if (expressionText) {
            expressionText.textContent = chineseName;
            expressionText.style.color = this.expressionColors[expression] || '#333';
        }
    }
};

// 导出模块
if (typeof window !== 'undefined') {
    window.VideoRenderer = VideoRenderer;
}