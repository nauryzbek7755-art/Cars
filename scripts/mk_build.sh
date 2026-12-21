mk () 
{ 
    D=$1;
    OUT=$2;
    CUES=$3;
    { 
        sed -n 1,36p tel/build.sh | sed "s/^D=tel/D=$D/; s/D='tel'/D='$D'/";
        cat $CUES;
        cat <<'EOF'
fx=fx/np.max(np.abs(fx))*0.85; st=np.stack([fx,fx],1)
with wave.open(f'{D}/fx2.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st*32767).astype(np.int16).tobytes())
print('fx ok',T)
PY
EOF

        grep "sidechaincompress" tel/build.sh;
        sed -n 61p tel/build.sh | sed "s/sans_telephone_30_jours/$OUT/";
        echo "echo BUILD_DONE"
    } > $D/build.sh
}
