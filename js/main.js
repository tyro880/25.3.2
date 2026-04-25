/**
 * 主程序
 * 协调所有模块，实现实时表情换脸功能
 */

document.addEventListener('DOMContentLoaded', async function() {
    // 获取DOM元素
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    const expressionText = document.getElementById('expressionText');
    
    // 状态变量
    let isRunning = false;
    let animationFrameId = null;
    let lastDetectionTime = 0;
    const detectionInterval = 100; // 检测间隔（毫秒），平衡性能和响应速度
    
    // 初始化
    async function init() {
        try {
            // 1. 加载模型
            expressionText.textContent = '加载模型中...';
            expressionText.style.color = '#3498db';
            
            const modelsLoaded = await FaceDetection.loadModels();
            if (!modelsLoaded) {
                showError('模型加载失败，请刷新页面重试');
                return;
            }
            
            // 2. 预加载SVG素材
            expressionText.textContent = '加载素材中...';
            
            const assets = await SVGAssets.preloadAssets(200);
            
            // 3. 初始化渲染器
            VideoRenderer.init(video, canvas, assets);
            
            // 4. 启动摄像头
            expressionText.textContent = '启动摄像头...';
            
            await startCamera();
            
            // 5. 开始检测循环
            expressionText.textContent = '检测中...';
            isRunning = true;
            detectionLoop();
            
            console.log('初始化完成，表情换脸应用已启动');
            
        } catch (error) {
            console.error('初始化失败:', error);
            showError('初始化失败: ' + error.message);
        }
    }
    
    /**
     * 启动摄像头
     */
    async function startCamera() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'user', // 前置摄像头
                    width: { ideal: 640 },
                    height: { ideal: 480 }
                },
                audio: false
            });
            
            video.srcObject = stream;
            
            // 等待视频加载完成
            return new Promise((resolve, reject) => {
                video.onloadedmetadata = () => {
                    video.play()
                        .then(resolve)
                        .catch(reject);
                };
                video.onerror = reject;
            });
            
        } catch (error) {
            console.error('摄像头启动失败:', error);
            throw new Error('无法访问摄像头，请确保已授予摄像头权限');
        }
    }
    
    /**
     * 检测循环
     */
    function detectionLoop() {
        if (!isRunning) return;
        
        const now = Date.now();
        
        // 控制检测频率
        if (now - lastDetectionTime >= detectionInterval) {
            lastDetectionTime = now;
            performDetection();
        }
        
        // 继续下一帧
        animationFrameId = requestAnimationFrame(detectionLoop);
    }
    
    /**
     * 执行单次检测
     */
    async function performDetection() {
        if (!video || video.readyState < 2) {
            return;
        }
        
        try {
            // 调整画布尺寸
            VideoRenderer.resizeCanvas();
            
            // 检测人脸
            const result = await FaceDetection.detectSingleFace(video);
            
            // 清除画布
            VideoRenderer.clear();
            
            if (result) {
                // 分析表情
                const dominantExpression = FaceDetection.getDominantExpression(result.expressions);
                
                // 分析嘴巴状态
                const isMouthOpen = FaceDetection.isMouthOpen(result.landmarks);
                const isSmiling = FaceDetection.isSmiling(result.landmarks);
                
                // 绘制效果
                VideoRenderer.drawEffects(
                    result,
                    dominantExpression.name,
                    isMouthOpen,
                    isSmiling
                );
                
                // 更新表情显示
                let displayText = dominantExpression.chineseName;
                
                // 如果有特殊状态，添加到显示
                if (isMouthOpen) {
                    displayText = '张嘴';
                } else if (dominantExpression.name === 'surprised') {
                    displayText = '惊讶';
                } else if (isSmiling || dominantExpression.name === 'happy') {
                    displayText = '开心';
                }
                
                VideoRenderer.updateExpressionDisplay(
                    dominantExpression.name,
                    displayText
                );
                
            } else {
                // 未检测到人脸
                VideoRenderer.updateExpressionDisplay('neutral', '未检测到人脸');
            }
            
        } catch (error) {
            console.error('检测过程出错:', error);
            // 不中断循环，继续尝试
        }
    }
    
    /**
     * 显示错误信息
     * @param {string} message - 错误信息
     */
    function showError(message) {
        expressionText.textContent = message;
        expressionText.style.color = '#e74c3c';
        
        // 也可以在控制台显示
        console.error(message);
    }
    
    /**
     * 停止应用
     */
    function stop() {
        isRunning = false;
        
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
        
        // 停止摄像头
        if (video.srcObject) {
            const tracks = video.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            video.srcObject = null;
        }
    }
    
    // 页面关闭时清理资源
    window.addEventListener('beforeunload', stop);
    
    // 开始初始化
    init();
});