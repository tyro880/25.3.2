/**
 * 人脸检测和表情识别模块
 * 使用face-api.js进行人脸检测、特征点检测和表情识别
 */

const FaceDetection = {
    // 模型是否已加载
    modelsLoaded: false,
    
    // 模型加载进度
    modelLoadProgress: 0,

    /**
     * 加载face-api.js模型
     * @returns {Promise<boolean>} 加载是否成功
     */
    loadModels: async function() {
        if (this.modelsLoaded) {
            return true;
        }
        
        try {
            // 使用CDN加载模型
            const MODEL_URL = 'https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/weights/';
            
            // 并行加载所有需要的模型
            await Promise.all([
                faceapi.loadSsdMobilenetv1Model(MODEL_URL),
                faceapi.loadFaceLandmarkModel(MODEL_URL),
                faceapi.loadFaceExpressionModel(MODEL_URL)
            ]);
            
            this.modelsLoaded = true;
            this.modelLoadProgress = 100;
            console.log('Face-api.js模型加载完成');
            return true;
            
        } catch (error) {
            console.error('模型加载失败:', error);
            return false;
        }
    },

    /**
     * 检测单张人脸
     * @param {HTMLVideoElement|HTMLCanvasElement|HTMLImageElement} input - 输入元素
     * @returns {Promise<Object|null>} 检测结果或null
     */
    detectSingleFace: async function(input) {
        if (!this.modelsLoaded) {
            console.error('模型尚未加载');
            return null;
        }
        
        try {
            // 检测人脸、特征点和表情
            const result = await faceapi.detectSingleFace(input)
                .withFaceLandmarks()
                .withFaceExpressions();
            
            return result;
            
        } catch (error) {
            console.error('人脸检测失败:', error);
            return null;
        }
    },

    /**
     * 检测多张人脸
     * @param {HTMLVideoElement|HTMLCanvasElement|HTMLImageElement} input - 输入元素
     * @returns {Promise<Array>} 检测结果数组
     */
    detectAllFaces: async function(input) {
        if (!this.modelsLoaded) {
            console.error('模型尚未加载');
            return [];
        }
        
        try {
            const results = await faceapi.detectAllFaces(input)
                .withFaceLandmarks()
                .withFaceExpressions();
            
            return results;
            
        } catch (error) {
            console.error('人脸检测失败:', error);
            return [];
        }
    },

    /**
     * 获取主要表情
     * @param {Object} expressions - 表情对象
     * @returns {Object} 包含表情名称和置信度的对象
     */
    getDominantExpression: function(expressions) {
        if (!expressions) {
            return { name: 'neutral', confidence: 0 };
        }
        
        const expressionsMap = {
            neutral: '中性',
            happy: '开心',
            sad: '悲伤',
            angry: '愤怒',
            fearful: '恐惧',
            disgusted: '厌恶',
            surprised: '惊讶'
        };
        
        let dominant = { name: 'neutral', confidence: 0 };
        
        // 遍历所有表情，找到置信度最高的
        for (const [expr, confidence] of Object.entries(expressions)) {
            if (confidence > dominant.confidence) {
                dominant = { name: expr, confidence };
            }
        }
        
        return {
            name: dominant.name,
            chineseName: expressionsMap[dominant.name] || dominant.name,
            confidence: dominant.confidence
        };
    },

    /**
     * 检测嘴巴是否张开
     * @param {Object} landmarks - 人脸特征点
     * @param {number} threshold - 阈值（相对于脸宽的比例）
     * @returns {boolean} 是否张嘴
     */
    isMouthOpen: function(landmarks, threshold = 0.15) {
        if (!landmarks || !landmarks.positions) {
            return false;
        }
        
        // 获取嘴巴的特征点（68点模型中，嘴巴点是48-67）
        // 上嘴唇中点：62
        // 下嘴唇中点：66
        const upperLip = landmarks.positions[62];
        const lowerLip = landmarks.positions[66];
        
        // 脸宽（用于归一化）
        const leftFace = landmarks.positions[0];
        const rightFace = landmarks.positions[16];
        const faceWidth = Math.abs(rightFace.x - leftFace.x);
        
        // 计算嘴巴张开程度
        const mouthOpenDistance = Math.abs(lowerLip.y - upperLip.y);
        const mouthOpenRatio = mouthOpenDistance / faceWidth;
        
        return mouthOpenRatio > threshold;
    },

    /**
     * 检测是否在笑（嘴巴弯曲程度）
     * @param {Object} landmarks - 人脸特征点
     * @param {number} threshold - 阈值
     * @returns {boolean} 是否在笑
     */
    isSmiling: function(landmarks, threshold = 0.02) {
        if (!landmarks || !landmarks.positions) {
            return false;
        }
        
        // 嘴巴角点：48（左）和54（右）
        const leftMouthCorner = landmarks.positions[48];
        const rightMouthCorner = landmarks.positions[54];
        
        // 上唇中点：51
        const upperLipCenter = landmarks.positions[51];
        
        // 计算嘴角相对于上唇中心的高度
        // 笑的时候嘴角会上扬
        const leftCornerY = leftMouthCorner.y;
        const rightCornerY = rightMouthCorner.y;
        const upperLipY = upperLipCenter.y;
        
        // 脸宽归一化
        const leftFace = landmarks.positions[0];
        const rightFace = landmarks.positions[16];
        const faceWidth = Math.abs(rightFace.x - leftFace.x);
        
        // 计算嘴角上扬程度
        const leftSmile = (upperLipY - leftCornerY) / faceWidth;
        const rightSmile = (upperLipY - rightCornerY) / faceWidth;
        
        // 如果两个嘴角都上扬超过阈值，认为是在笑
        return leftSmile > threshold && rightSmile > threshold;
    },

    /**
     * 获取眼睛位置（用于放置墨镜）
     * @param {Object} landmarks - 人脸特征点
     * @returns {Object} 包含眼睛中心、宽度和高度的对象
     */
    getEyesPosition: function(landmarks) {
        if (!landmarks || !landmarks.positions) {
            return null;
        }
        
        // 左眼特征点：36-41
        // 右眼特征点：42-47
        
        // 计算左眼中心
        const leftEyePoints = landmarks.positions.slice(36, 42);
        const leftEyeCenter = {
            x: leftEyePoints.reduce((sum, p) => sum + p.x, 0) / leftEyePoints.length,
            y: leftEyePoints.reduce((sum, p) => sum + p.y, 0) / leftEyePoints.length
        };
        
        // 计算右眼中心
        const rightEyePoints = landmarks.positions.slice(42, 48);
        const rightEyeCenter = {
            x: rightEyePoints.reduce((sum, p) => sum + p.x, 0) / rightEyePoints.length,
            y: rightEyePoints.reduce((sum, p) => sum + p.y, 0) / rightEyePoints.length
        };
        
        // 计算两眼之间的距离
        const eyeDistance = Math.abs(rightEyeCenter.x - leftEyeCenter.x);
        
        // 计算眼睛区域的宽度和高度
        const eyeWidth = eyeDistance * 1.5; // 稍微宽一点，覆盖整个眼睛区域
        const eyeHeight = eyeDistance * 0.4;
        
        // 计算中心位置
        const centerX = (leftEyeCenter.x + rightEyeCenter.x) / 2;
        const centerY = (leftEyeCenter.y + rightEyeCenter.y) / 2;
        
        return {
            centerX,
            centerY,
            width: eyeWidth,
            height: eyeHeight,
            leftEyeCenter,
            rightEyeCenter
        };
    },

    /**
     * 获取嘴巴位置（用于放置汉堡）
     * @param {Object} landmarks - 人脸特征点
     * @returns {Object} 包含嘴巴中心、宽度和高度的对象
     */
    getMouthPosition: function(landmarks) {
        if (!landmarks || !landmarks.positions) {
            return null;
        }
        
        // 嘴巴特征点：48-67
        
        // 计算嘴巴边界
        const mouthPoints = landmarks.positions.slice(48, 68);
        
        const minX = Math.min(...mouthPoints.map(p => p.x));
        const maxX = Math.max(...mouthPoints.map(p => p.x));
        const minY = Math.min(...mouthPoints.map(p => p.y));
        const maxY = Math.max(...mouthPoints.map(p => p.y));
        
        const width = maxX - minX;
        const height = maxY - minY;
        const centerX = minX + width / 2;
        const centerY = minY + height / 2;
        
        return {
            centerX,
            centerY,
            width,
            height,
            minX,
            maxX,
            minY,
            maxY
        };
    },

    /**
     * 获取头部顶部位置（用于放置爆炸头）
     * @param {Object} detection - 检测结果（包含边界框）
     * @param {Object} landmarks - 人脸特征点
     * @returns {Object} 包含位置和尺寸的对象
     */
    getHeadTopPosition: function(detection, landmarks) {
        if (!detection || !landmarks || !landmarks.positions) {
            return null;
        }
        
        // 使用边界框来确定头部位置
        const box = detection.box;
        
        // 爆炸头应该在头顶上方，覆盖头部上方区域
        const headWidth = box.width;
        const headHeight = box.height;
        
        // 爆炸头的尺寸稍微大于头部
        const afroWidth = headWidth * 1.3;
        const afroHeight = headHeight * 0.8;
        
        // 位置：头顶上方
        const centerX = box.x + box.width / 2;
        const centerY = box.y - headHeight * 0.2;
        
        return {
            centerX,
            centerY,
            width: afroWidth,
            height: afroHeight
        };
    }
};

// 导出模块
if (typeof window !== 'undefined') {
    window.FaceDetection = FaceDetection;
}