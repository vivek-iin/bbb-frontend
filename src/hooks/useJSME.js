import { useState, useEffect, useRef } from 'react';
import { JSME_CONFIG, CAFFEINE_SMILES } from '../lib/constants';

export const useJSME = (useEditor, onSmilesChange) => {
  const jsmeRef = useRef(null);
  const initRef = useRef(false);
  const [jsmeInstance, setJsmeInstance] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadJSME = () => {
      return new Promise((resolve, reject) => {
        if (window.JSApplet) {
          resolve();
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://jsme-editor.github.io/dist/jsme/jsme.nocache.js';
        script.onload = () => setTimeout(resolve, 100);
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    const initializeJSME = async () => {
      if (initRef.current || !useEditor) return;

      try {
        await loadJSME();

        if (jsmeRef.current && window.JSApplet && !initRef.current) {
          initRef.current = true;
          jsmeRef.current.innerHTML = '';

          const jsme = new window.JSApplet.JSME("jsme-container", "100%", "300px", JSME_CONFIG);
          setJsmeInstance(jsme);

          jsme.setCallBack("AfterStructureModified", function (jsmeEvent) {
            const smilesString = jsme.smiles();
            onSmilesChange(smilesString);
          });
        }
      } catch (error) {
        console.error('Failed to load JSME:', error);
        setError('Failed to load chemical editor: ' + error.message);
        initRef.current = false;
      }
    };

    if (useEditor) {
      initializeJSME();
    }

    return () => {
      if (jsmeRef.current && !useEditor) {
        jsmeRef.current.innerHTML = '';
        initRef.current = false;
        setJsmeInstance(null);
      }
    };
  }, [useEditor, onSmilesChange]);

  const clearStructure = () => {
    if (jsmeInstance) {
      jsmeInstance.clear();
      onSmilesChange('');
    }
  };

  const loadSampleMolecule = () => {
    if (jsmeInstance) {
      jsmeInstance.readGenericMolecularInput(CAFFEINE_SMILES);
    }
  };

  return {
    jsmeRef,
    jsmeInstance,
    error,
    clearStructure,
    loadSampleMolecule
  };
};